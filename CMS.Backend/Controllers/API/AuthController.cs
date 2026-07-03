using Microsoft.AspNetCore.Mvc;
using CMS.Data;
using CMS.Data.Entitis;
using BCrypt.Net;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Caching.Memory;
using CMS.Backend.Helpers;

namespace CMS.Backend.Controllers.API
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly ApplicationDbContext _context;
        private readonly IConfiguration _configuration;
        private readonly IMemoryCache _cache;

        public AuthController(ApplicationDbContext context, IConfiguration configuration, IMemoryCache cache)
        {
            _context = context;
            _configuration = configuration;
            _cache = cache;
        }

        public class RegisterRequest
        {
            public string Username { get; set; }
            public string Password { get; set; }
            public string FullName { get; set; }
        }

        [HttpPost("register")]
        public IActionResult Register([FromBody] RegisterRequest request)
        {
            if (string.IsNullOrWhiteSpace(request.Username) || 
                string.IsNullOrWhiteSpace(request.Password) || 
                string.IsNullOrWhiteSpace(request.FullName))
            {
                return BadRequest(new { message = "Vui lòng nhập đầy đủ thông tin (Họ tên, Email, Mật khẩu)." });
            }

            // Kiểm tra xem Username (email) đã tồn tại chưa
            if (_context.Users.Any(u => u.Username == request.Username) || _context.Customers.Any(c => c.Email == request.Username))
            {
                return BadRequest(new { message = "Tên đăng nhập (Email) đã tồn tại!" });
            }

            try
            {
                var newUser = new User
                {
                    Username = request.Username,
                    PasswordHash = BCrypt.Net.BCrypt.HashPassword(request.Password),
                    FullName = request.FullName,
                    Role = "User",
                    AvatarUrl = ""
                };

                _context.Users.Add(newUser);

                // Thêm vào bảng Khách hàng (Customers) để hiển thị trong Backend
                var newCustomer = new Customer
                {
                    FullName = request.FullName,
                    Email = request.Username,
                    Password = newUser.PasswordHash
                };
                
                _context.Customers.Add(newCustomer);

                _context.SaveChanges();

                return Ok(new { message = "Đăng ký thành công!" });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Lỗi hệ thống: " + ex.Message });
            }
        }

        public class LoginRequest
        {
            public string Username { get; set; }
            public string Password { get; set; }
        }

        [HttpPost("login")]
        public IActionResult Login([FromBody] LoginRequest request)
        {
            if (string.IsNullOrWhiteSpace(request.Username) || string.IsNullOrWhiteSpace(request.Password))
            {
                return BadRequest(new { message = "Vui lòng nhập email và mật khẩu." });
            }

            var user = _context.Users.FirstOrDefault(u => u.Username == request.Username);
            if (user == null)
            {
                return Unauthorized(new { message = "Tài khoản không tồn tại." });
            }

            if (!BCrypt.Net.BCrypt.Verify(request.Password, user.PasswordHash))
            {
                return Unauthorized(new { message = "Mật khẩu không chính xác." });
            }

            // Tạo danh sách Claims (Thông tin nhúng trong Token)
            var authClaims = new List<Claim>
            {
                new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
                new Claim(ClaimTypes.Name, user.Username),
                new Claim(ClaimTypes.Role, user.Role ?? "User")
            };

            // Sinh khóa ký từ cấu hình
            var authSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_configuration["Jwt:Key"]));

            // Tạo Token
            var token = new JwtSecurityToken(
                issuer: _configuration["Jwt:Issuer"],
                audience: _configuration["Jwt:Audience"],
                expires: DateTime.Now.AddDays(Convert.ToDouble(_configuration["Jwt:ExpireDays"])),
                claims: authClaims,
                signingCredentials: new SigningCredentials(authSigningKey, SecurityAlgorithms.HmacSha256)
            );

            // Xuất Token ra chuỗi string
            var jwtString = new JwtSecurityTokenHandler().WriteToken(token);

            return Ok(new
            {
                token = jwtString,
                user = new 
                {
                    id = user.Id,
                    username = user.Username,
                    fullName = user.FullName,
                    role = user.Role
                }
            });
        }

        public class ForgotPasswordRequest
        {
            public string Email { get; set; }
        }

        [HttpPost("forgot-password")]
        public IActionResult ForgotPassword([FromBody] ForgotPasswordRequest request)
        {
            if (string.IsNullOrWhiteSpace(request.Email))
            {
                return BadRequest(new { message = "Vui lòng nhập Email." });
            }

            var user = _context.Users.FirstOrDefault(u => u.Username == request.Email);
            if (user == null)
            {
                return BadRequest(new { message = "Email không tồn tại trong hệ thống." });
            }

            // Sinh mã OTP 6 số
            string otp = new Random().Next(100000, 999999).ToString();

            // Lưu vào MemoryCache trong 5 phút
            var cacheOptions = new MemoryCacheEntryOptions().SetAbsoluteExpiration(TimeSpan.FromMinutes(5));
            _cache.Set($"OTP_{request.Email}", otp, cacheOptions);

            // Gửi qua Email
            var emailHelper = new EmailHelper(_configuration);
            string subject = "Mã xác nhận quên mật khẩu";
            string body = $"<h3>Mã xác nhận của bạn là: <strong style='color:red;'>{otp}</strong></h3><p>Mã này sẽ hết hạn sau 5 phút.</p>";
            emailHelper.SendEmail(request.Email, subject, body);

            return Ok(new { message = "Mã OTP đã được gửi đến email của bạn." });
        }

        public class VerifyOtpRequest
        {
            public string Email { get; set; }
            public string Otp { get; set; }
        }

        [HttpPost("verify-otp")]
        public IActionResult VerifyOtp([FromBody] VerifyOtpRequest request)
        {
            if (string.IsNullOrWhiteSpace(request.Email) || string.IsNullOrWhiteSpace(request.Otp))
            {
                return BadRequest(new { message = "Vui lòng nhập đầy đủ thông tin." });
            }

            string email = request.Email.Trim();
            string otp = request.Otp.Trim();

            if (_cache.TryGetValue($"OTP_{email}", out string savedOtp))
            {
                if (savedOtp != otp)
                {
                    return BadRequest(new { message = "Mã OTP không chính xác." });
                }
                return Ok(new { message = "Mã OTP hợp lệ." });
            }
            return BadRequest(new { message = "Mã OTP không hợp lệ hoặc đã hết hạn." });
        }

        public class ResetPasswordRequest
        {
            public string Email { get; set; }
            public string Otp { get; set; }
            public string NewPassword { get; set; }
        }

        [HttpPost("reset-password")]
        public IActionResult ResetPassword([FromBody] ResetPasswordRequest request)
        {
            if (string.IsNullOrWhiteSpace(request.Email) || string.IsNullOrWhiteSpace(request.Otp) || string.IsNullOrWhiteSpace(request.NewPassword))
            {
                return BadRequest(new { message = "Vui lòng nhập đầy đủ thông tin." });
            }

            // Kiểm tra OTP trong Cache
            if (_cache.TryGetValue($"OTP_{request.Email}", out string savedOtp))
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

            var user = _context.Users.FirstOrDefault(u => u.Username == request.Email);
            if (user == null)
            {
                return BadRequest(new { message = "Tài khoản không tồn tại." });
            }

            // Xóa OTP khỏi Cache sau khi sử dụng
            _cache.Remove($"OTP_{request.Email}");

            // Cập nhật mật khẩu mới
            user.PasswordHash = BCrypt.Net.BCrypt.HashPassword(request.NewPassword);

            var customer = _context.Customers.FirstOrDefault(c => c.Email == request.Email);
            if (customer != null)
            {
                customer.Password = user.PasswordHash;
            }

            _context.SaveChanges();

            // Gửi email thông báo đổi mật khẩu thành công
            var emailHelper = new EmailHelper(_configuration);
            string subject = "Thay đổi mật khẩu thành công";
            string body = $"<h3>Xin chào {user.FullName},</h3><p>Mật khẩu tài khoản của bạn trên BaoCMS vừa được đặt lại thành công thông qua tính năng Quên mật khẩu.</p><p>Nếu bạn không thực hiện yêu cầu này, vui lòng liên hệ Admin ngay lập tức.</p>";
            emailHelper.SendEmail(request.Email, subject, body);

            return Ok(new { message = "Mật khẩu đã được đặt lại thành công. Bạn có thể đăng nhập bằng mật khẩu mới." });
        }

        public class ChangePasswordRequest
        {
            public string Email { get; set; }
            public string OldPassword { get; set; }
            public string NewPassword { get; set; }
        }

        [HttpPost("change-password")]
        public IActionResult ChangePassword([FromBody] ChangePasswordRequest request)
        {
            if (string.IsNullOrWhiteSpace(request.Email) || string.IsNullOrWhiteSpace(request.OldPassword) || string.IsNullOrWhiteSpace(request.NewPassword))
            {
                return BadRequest(new { message = "Vui lòng nhập đầy đủ thông tin (Email, Mật khẩu cũ, Mật khẩu mới)." });
            }

            var user = _context.Users.FirstOrDefault(u => u.Username == request.Email);
            if (user == null)
            {
                return BadRequest(new { message = "Tài khoản không tồn tại." });
            }

            if (!BCrypt.Net.BCrypt.Verify(request.OldPassword, user.PasswordHash))
            {
                return BadRequest(new { message = "Mật khẩu cũ không chính xác." });
            }

            // Cập nhật mật khẩu mới
            user.PasswordHash = BCrypt.Net.BCrypt.HashPassword(request.NewPassword);

            var customer = _context.Customers.FirstOrDefault(c => c.Email == request.Email);
            if (customer != null)
            {
                customer.Password = user.PasswordHash;
            }

            _context.SaveChanges();

            // Gửi thông báo thực về email
            var emailHelper = new EmailHelper(_configuration);
            string subject = "Thông báo thay đổi mật khẩu";
            string body = $"<h3>Xin chào {user.FullName},</h3><p>Bạn vừa thực hiện Đổi mật khẩu thành công trên hệ thống BaoCMS.</p><p>Nếu bạn không thực hiện yêu cầu này, vui lòng liên hệ Admin ngay lập tức.</p>";
            emailHelper.SendEmail(request.Email, subject, body);

            return Ok(new { message = "Đổi mật khẩu thành công! Email thông báo đã được gửi đi." });
        }
    }
}
