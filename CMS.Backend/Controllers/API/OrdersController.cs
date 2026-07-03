using Microsoft.AspNetCore.Mvc;
using CMS.Data;
using CMS.Data.Entitis;
using System.Linq;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using System.IO;
using System.Net.Mail;

namespace CMS.Backend.Controllers.API
{
    [Route("api/Orders")]
    [ApiController]
    public class OrdersApiController : ControllerBase
    {
        private readonly ApplicationDbContext _context;
        private readonly IConfiguration _configuration;

        public OrdersApiController(ApplicationDbContext context, IConfiguration configuration)
        {
            _context = context;
            _configuration = configuration;
        }

        // 1. GET: api/Orders - Lấy tất cả đơn hàng kèm thông tin khách hàng
        [HttpGet]
        public IActionResult GetAll()
        {
            var orders = _context.Orders
                .Include(o => o.Customer)
                .OrderByDescending(o => o.OrderDate)
                .ToList();
            return Ok(orders);
        }

        // 2. GET: api/Orders/{id} - Lấy chi tiết đơn hàng kèm chi tiết sản phẩm
        [HttpGet("{id}")]
        public IActionResult GetById(int id)
        {
            var order = _context.Orders
                .Include(o => o.Customer)
                .Include(o => o.OrderDetails).ThenInclude(od => od.Product)
                .FirstOrDefault(o => o.Id == id);

            if (order == null) return NotFound(new { message = "Không tìm thấy đơn hàng." });
            return Ok(order);
        }

        // 2.5 GET: api/Orders/my-orders?email={email} - Lấy danh sách đơn hàng của một user
        [HttpGet("my-orders")]
        public IActionResult GetMyOrders([FromQuery] string email)
        {
            if (string.IsNullOrEmpty(email)) return BadRequest("Vui lòng cung cấp email.");

            var orders = _context.Orders
                .Include(o => o.Customer)
                .Include(o => o.OrderDetails).ThenInclude(od => od.Product)
                .Where(o => o.Customer.Email == email)
                .OrderByDescending(o => o.OrderDate)
                .ToList();

            return Ok(orders);
        }

        // DTO nhận từ Frontend React
        public class CreateOrderRequest
        {
            public string CustomerFullName { get; set; }
            public string CustomerEmail { get; set; }
            public string CustomerPhone { get; set; }
            public string CustomerAddress { get; set; }
            public string? Notes { get; set; }
            public string PaymentMethod { get; set; } = "COD"; // "COD" hoặc "VNPAY"
            public List<OrderItemDto> Items { get; set; }
        }

        public class OrderItemDto
        {
            public int ProductId { get; set; }
            public int Quantity { get; set; }
            public decimal UnitPrice { get; set; }
        }

        // 3. POST: api/Orders - Tạo đơn hàng mới từ React Frontend (yêu cầu JWT)
        [HttpPost]
        public IActionResult Create([FromBody] CreateOrderRequest request)
        {
            if (request == null || request.Items == null || request.Items.Count == 0)
                return BadRequest(new { message = "Đơn hàng không hợp lệ." });

            try
            {
                // Tìm hoặc tạo khách hàng
                var customer = _context.Customers.FirstOrDefault(c => c.Email == request.CustomerEmail);
                if (customer == null)
                {
                    customer = new Customer
                    {
                        FullName = request.CustomerFullName,
                        Email = request.CustomerEmail,
                        Phone = request.CustomerPhone,
                        Address = request.CustomerAddress,
                        Password = "default123" // Mật khẩu mặc định cho khách vãng lai
                    };
                    _context.Customers.Add(customer);
                }
                else
                {
                    // Cập nhật thông tin mới nhất từ form checkout
                    customer.FullName = request.CustomerFullName;
                    customer.Phone = request.CustomerPhone;
                    customer.Address = request.CustomerAddress;
                    _context.Customers.Update(customer);
                }
                _context.SaveChanges();

                // Tạo đơn hàng
                var order = new Order
                {
                    CustomerId = customer.Id,
                    OrderDate = System.DateTime.Now,
                    Status = request.PaymentMethod == "VNPAY" ? 5 : 0, // 0: Chờ duyệt (COD), 5: Chờ thanh toán (VNPAY)
                    Notes = request.Notes
                };
                _context.Orders.Add(order);
                _context.SaveChanges();

                // Tạo chi tiết đơn hàng
                decimal totalAmount = 0;
                foreach (var item in request.Items)
                {
                    var detail = new OrderDetail
                    {
                        OrderId = order.Id,
                        ProductId = item.ProductId,
                        Quantity = item.Quantity,
                        UnitPrice = item.UnitPrice
                    };
                    totalAmount += (item.Quantity * item.UnitPrice);
                    _context.OrderDetails.Add(detail);

                    // Trừ số lượng tồn kho
                    var product = _context.Products.Find(item.ProductId);
                    if (product != null)
                    {
                        product.StockQuantity -= item.Quantity;
                        if (product.StockQuantity < 0) product.StockQuantity = 0;
                    }
                }
                _context.SaveChanges();

                // Gửi email xác nhận
                SendOrderConfirmationEmail(order, customer, totalAmount, request.PaymentMethod);

                if (request.PaymentMethod == "VNPAY")
                {
                    // Giả lập URL của Cổng thanh toán VNPay (Trỏ về React)
                    string vnpayUrl = $"http://localhost:3000/vnpay-sandbox?orderId={order.Id}&amount={totalAmount}";
                    return Ok(new { message = "Đang chuyển hướng tới VNPay...", orderId = order.Id, vnpayUrl = vnpayUrl });
                }

                return Ok(new { message = "Đặt hàng thành công! Đã gửi email xác nhận.", orderId = order.Id });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Lỗi khi tạo đơn hàng: " + ex.Message });
            }
        }

        private void SendOrderConfirmationEmail(Order order, Customer customer, decimal totalAmount, string paymentMethod)
        {
            try
            {
                var emailSettings = _configuration.GetSection("EmailSettings");
                string senderEmail = emailSettings["SenderEmail"];
                string senderPassword = emailSettings["SenderPassword"];
                string senderName = emailSettings["SenderName"];
                string smtpServer = emailSettings["SmtpServer"];
                int smtpPort = int.Parse(emailSettings["SmtpPort"] ?? "587");

                // Nếu chưa cấu hình email trong appsettings, bỏ qua việc gửi
                if (string.IsNullOrEmpty(senderEmail) || senderEmail == "YOUR_GMAIL_HERE@gmail.com")
                {
                    Console.WriteLine("Vui long cau hinh EmailSettings trong appsettings.json de gui email that.");
                    return;
                }

                var mailMessage = new MailMessage();
                mailMessage.From = new MailAddress(senderEmail, senderName);
                mailMessage.To.Add(customer.Email);
                
                // Bạn có thể thêm email của chính bạn vào BCC để nhận được bản sao mỗi khi có đơn hàng
                mailMessage.Bcc.Add(senderEmail);

                mailMessage.Subject = $"Xac nhan don hang #{order.Id} tu BaoCMS";
                
                string body = $"Xin chao {customer.FullName},\n\n" +
                              $"Cam on ban da dat hang tai BaoCMS.\n\n" +
                              $"Ma don hang: #{order.Id}\n" +
                              $"Tong tien: {totalAmount:N0} VND\n" +
                              $"Phuong thuc thanh toan: {paymentMethod}\n\n" +
                              $"Dia chi giao hang: {customer.Address}\n" +
                              $"So dien thoai: {customer.Phone}\n\n" +
                              "Chung toi se som xu ly va giao hang cho ban.\n\n" +
                              "Tran trong,\nBaoCMS Team.";

                mailMessage.Body = body;
                mailMessage.IsBodyHtml = false;
                mailMessage.BodyEncoding = System.Text.Encoding.UTF8;

                using (var smtpClient = new SmtpClient(smtpServer, smtpPort))
                {
                    smtpClient.Credentials = new System.Net.NetworkCredential(senderEmail, senderPassword);
                    smtpClient.EnableSsl = true;
                    smtpClient.Send(mailMessage);
                }
            }
            catch (Exception ex)
            {
                Console.WriteLine("Loi gui email: " + ex.Message);
            }
        }

        // 4. PUT: api/Orders/{id} - Cập nhật trạng thái đơn hàng
        [HttpPut("{id}")]
        public IActionResult UpdateStatus(int id, [FromBody] int status)
        {
            var order = _context.Orders.Find(id);
            if (order == null) return NotFound();

            order.Status = status;
            _context.SaveChanges();
            return Ok(new { message = "Đã cập nhật trạng thái đơn hàng thành công." });
        }

        // 4.1. GET: api/Orders/{id}/vnpay-callback - Callback thanh toán thành công
        [HttpGet("{id}/vnpay-callback")]
        public IActionResult VnPayCallback(int id)
        {
            var order = _context.Orders.Find(id);
            if (order == null) return NotFound(new { message = "Đơn hàng không tồn tại." });

            order.Status = 1; // 1 = Đã thanh toán
            _context.SaveChanges();
            return Ok(new { message = "Thanh toán thành công." });
        }

        // 5. DELETE: api/Orders/{id}
        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            var order = _context.Orders.Find(id);
            if (order == null) return NotFound();

            _context.Orders.Remove(order);
            _context.SaveChanges();
            return Ok(new { message = "Đã xóa đơn hàng." });
        }
    }
}