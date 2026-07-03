using Microsoft.AspNetCore.Mvc;
using CMS.Data;
using CMS.Data.Entitis;
using System.Linq;
using BCrypt.Net;
using Microsoft.Extensions.Caching.Memory;
using Microsoft.Extensions.Configuration;
using CMS.Backend.Helpers;

namespace CMS.Backend.Controllers.API
{
    [Route("api/Customers")]
    [ApiController]
    public class CustomersApiController : ControllerBase
    {
        private readonly ApplicationDbContext _context;
        private readonly IMemoryCache _cache;
        private readonly IConfiguration _configuration;

        public CustomersApiController(ApplicationDbContext context, IMemoryCache cache, IConfiguration configuration)
        {
            _context = context;
            _cache = cache;
            _configuration = configuration;
        }

        // 1. GET: api/Customers
        [HttpGet]
        public IActionResult GetAll()
        {
            var customers = _context.Customers.ToList();
            return Ok(customers);
        }

        // 2. GET: api/Customers/{id}
        [HttpGet("{id}")]
        public IActionResult GetById(int id)
        {
            var customer = _context.Customers.Find(id);
            if (customer == null) return NotFound(new { message = "Không tìm thấy khách hàng." });
            return Ok(customer);
        }

        // 3. POST: api/Customers
        [HttpPost]
        public IActionResult Create(Customer customer)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            if (_context.Customers.Any(c => c.Email == customer.Email))
            {
                return BadRequest(new { message = "Email này đã được sử dụng!" });
            }

            if (!string.IsNullOrEmpty(customer.Password))
            {
                customer.Password = BCrypt.Net.BCrypt.HashPassword(customer.Password);
            }

            _context.Customers.Add(customer);
            _context.SaveChanges();
            return CreatedAtAction(nameof(GetById), new { id = customer.Id }, customer);
        }

        public class CustomerRegisterRequest
        {
            public string FullName { get; set; }
            public string Email { get; set; }
            public string Phone { get; set; }
            public string Address { get; set; }
            public string Password { get; set; }
        }

        // 3.5 POST: api/Customers/register
        [HttpPost("register")]
        public IActionResult Register([FromBody] CustomerRegisterRequest request)
        {
            if (string.IsNullOrWhiteSpace(request.Email) || string.IsNullOrWhiteSpace(request.Password))
            {
                return BadRequest(new { message = "Vui lòng nhập Email và Mật khẩu!" });
            }

            // Kiểm tra trùng lặp Email
            if (_context.Customers.Any(c => c.Email == request.Email))
            {
                return BadRequest(new { message = "Email này đã được đăng ký! Vui lòng dùng email khác." });
            }

            var newCustomer = new Customer
            {
                FullName = request.FullName,
                Email = request.Email,
                Phone = request.Phone,
                Address = request.Address,
                // Mã hóa mật khẩu tự động trước khi lưu
                Password = BCrypt.Net.BCrypt.HashPassword(request.Password)
            };

            _context.Customers.Add(newCustomer);
            _context.SaveChanges();

            return Ok(new { message = "Đăng ký tài khoản khách hàng thành công!", customerId = newCustomer.Id });
        }

        // 4. PUT: api/Customers/{id}
        [HttpPut("{id}")]
        public IActionResult Update(int id, Customer customer)
        {
            var existingCustomer = _context.Customers.Find(id);
            if (existingCustomer == null) return NotFound();

            existingCustomer.FullName = customer.FullName;
            existingCustomer.Email = customer.Email;
            existingCustomer.Phone = customer.Phone;
            existingCustomer.Address = customer.Address;
            // Lưu ý: Thường không cập nhật Password trực tiếp qua API như thế này trong thực tế

            _context.SaveChanges();
            return Ok(existingCustomer);
        }

        // 5. DELETE: api/Customers/{id}
        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            var customer = _context.Customers.Find(id);
            if (customer == null) return NotFound();

            _context.Customers.Remove(customer);
            _context.SaveChanges();
            return Ok(new { message = "Đã xóa khách hàng thành công." });
        }

        public class CustomerForgotPasswordRequest
        {
            public string Email { get; set; }
        }

        // 6. POST: api/Customers/forgot-password
        [HttpPost("forgot-password")]
        public IActionResult ForgotPassword([FromBody] CustomerForgotPasswordRequest request)
        {
            if (string.IsNullOrWhiteSpace(request.Email))
            {
                return BadRequest(new { message = "Vui lòng nhập Email." });
            }

            var customer = _context.Customers.FirstOrDefault(c => c.Email == request.Email);
            if (customer == null)
            {
                return BadRequest(new { message = "Email khách hàng không tồn tại." });
            }

            string otp = new Random().Next(100000, 999999).ToString();

            var cacheOptions = new MemoryCacheEntryOptions().SetAbsoluteExpiration(TimeSpan.FromMinutes(5));
            _cache.Set($"C_OTP_{request.Email}", otp, cacheOptions);

            var emailHelper = new EmailHelper(_configuration);
            string subject = "Mã xác nhận quên mật khẩu khách hàng";
            string body = $"<h3>Mã xác nhận của bạn là: <strong style='color:red;'>{otp}</strong></h3><p>Mã này sẽ hết hạn sau 5 phút.</p>";
            emailHelper.SendEmail(request.Email, subject, body);

            return Ok(new { message = "Mã OTP đã được gửi đến email của bạn." });
        }

        public class CustomerVerifyOtpRequest
        {
            public string Email { get; set; }
            public string Otp { get; set; }
        }

        // 6.5 POST: api/Customers/verify-otp
        [HttpPost("verify-otp")]
        public IActionResult VerifyOtp([FromBody] CustomerVerifyOtpRequest request)
        {
            if (string.IsNullOrWhiteSpace(request.Email) || string.IsNullOrWhiteSpace(request.Otp))
            {
                return BadRequest(new { message = "Vui lòng nhập đầy đủ thông tin." });
            }

            if (_cache.TryGetValue($"C_OTP_{request.Email}", out string savedOtp))
            {
                if (savedOtp != request.Otp)
                {
                    return BadRequest(new { message = "Mã OTP không chính xác." });
                }
                return Ok(new { message = "Mã OTP hợp lệ." });
            }
            return BadRequest(new { message = "Mã OTP không hợp lệ hoặc đã hết hạn." });
        }

        public class CustomerResetPasswordRequest
        {
            public string Email { get; set; }
            public string Otp { get; set; }
            public string NewPassword { get; set; }
        }

        // 7. POST: api/Customers/reset-password
        [HttpPost("reset-password")]
        public IActionResult ResetPassword([FromBody] CustomerResetPasswordRequest request)
        {
            if (string.IsNullOrWhiteSpace(request.Email) || string.IsNullOrWhiteSpace(request.Otp) || string.IsNullOrWhiteSpace(request.NewPassword))
            {
                return BadRequest(new { message = "Vui lòng nhập đầy đủ thông tin." });
            }

            if (_cache.TryGetValue($"C_OTP_{request.Email}", out string savedOtp))
            {
                if (savedOtp != request.Otp)
                {
                    return BadRequest(new { message = "Mã OTP không chính xác." });
                }
            }
            else
            {
                return BadRequest(new { message = "Mã OTP không hợp lệ hoặc đã hết hạn." });
            }

            var customer = _context.Customers.FirstOrDefault(c => c.Email == request.Email);
            if (customer == null)
            {
                return BadRequest(new { message = "Khách hàng không tồn tại." });
            }

            // Xóa mã OTP sau khi sử dụng
            _cache.Remove($"C_OTP_{request.Email}");

            customer.Password = BCrypt.Net.BCrypt.HashPassword(request.NewPassword);
            _context.SaveChanges();

            // Gửi email thông báo đổi mật khẩu thành công
            var emailHelper = new EmailHelper(_configuration);
            string subject = "Thay đổi mật khẩu khách hàng thành công";
            string body = $"<h3>Xin chào {customer.FullName},</h3><p>Mật khẩu tài khoản khách hàng của bạn trên BaoCMS vừa được đặt lại thành công thông qua tính năng Quên mật khẩu.</p><p>Nếu bạn không thực hiện yêu cầu này, vui lòng liên hệ Admin ngay lập tức.</p>";
            emailHelper.SendEmail(request.Email, subject, body);

            return Ok(new { message = "Mật khẩu đã được đặt lại thành công!" });
        }

        public class CustomerChangePasswordRequest
        {
            public string Email { get; set; }
            public string OldPassword { get; set; }
            public string NewPassword { get; set; }
        }

        // 8. POST: api/Customers/change-password
        [HttpPost("change-password")]
        public IActionResult ChangePassword([FromBody] CustomerChangePasswordRequest request)
        {
            if (string.IsNullOrWhiteSpace(request.Email) || string.IsNullOrWhiteSpace(request.OldPassword) || string.IsNullOrWhiteSpace(request.NewPassword))
            {
                return BadRequest(new { message = "Vui lòng nhập đầy đủ thông tin (Email, Mật khẩu cũ, Mật khẩu mới)." });
            }

            var customer = _context.Customers.FirstOrDefault(c => c.Email == request.Email);
            if (customer == null)
            {
                return BadRequest(new { message = "Tài khoản khách hàng không tồn tại." });
            }

            if (!BCrypt.Net.BCrypt.Verify(request.OldPassword, customer.Password))
            {
                return BadRequest(new { message = "Mật khẩu cũ không chính xác." });
            }

            // Cập nhật mật khẩu mới
            customer.Password = BCrypt.Net.BCrypt.HashPassword(request.NewPassword);
            _context.SaveChanges();

            // Gửi thông báo thực về email
            var emailHelper = new EmailHelper(_configuration);
            string subject = "Thông báo thay đổi mật khẩu khách hàng";
            string body = $"<h3>Xin chào {customer.FullName},</h3><p>Bạn vừa thực hiện Đổi mật khẩu thành công trên hệ thống BaoCMS.</p><p>Nếu bạn không thực hiện yêu cầu này, vui lòng liên hệ Admin ngay lập tức.</p>";
            emailHelper.SendEmail(request.Email, subject, body);

            return Ok(new { message = "Đổi mật khẩu thành công! Email thông báo đã được gửi đi." });
        }
    }
}