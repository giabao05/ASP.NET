using Microsoft.AspNetCore.Mvc;
using CMS.Data;
using CMS.Data.Entitis;
using System.Linq;

namespace CMS.Backend.Controllers.API
{
    [Route("api/[controller]")]
    [ApiController]
    public class UsersController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public UsersController(ApplicationDbContext context)
        {
            _context = context;
        }

        // 1. GET: api/Users - Lấy danh sách người dùng (Không trả về Password)
        [HttpGet]
        public IActionResult GetAll()
        {
            var users = _context.Users.Select(u => new {
                u.Id,
                u.Username,
                u.FullName,
                u.Role
            }).ToList();
            return Ok(users);
        }

        // 2. GET: api/Users/{id}
        [HttpGet("{id}")]
        public IActionResult GetById(int id)
        {
            var user = _context.Users.Select(u => new {
                u.Id,
                u.Username,
                u.FullName,
                u.Role
            }).FirstOrDefault(u => u.Id == id);

            if (user == null) return NotFound();
            return Ok(user);
        }

        // 3. POST: api/Users - Thêm người dùng mới
        [HttpPost]
        public IActionResult Create(User user)
        {
            // Lưu ý: Password nên được hash trước khi lưu vào DB
            _context.Users.Add(user);
            _context.SaveChanges();
            return Ok(new { message = "Thêm người dùng thành công" });
        }

        // 4. DELETE: api/Users/{id}
        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            var user = _context.Users.Find(id);
            if (user == null) return NotFound();

            _context.Users.Remove(user);
            _context.SaveChanges();
            return Ok(new { message = "Đã xóa người dùng." });
        }

        // 5. GET: api/Users/my-profile?username={username}
        [HttpGet("my-profile")]
        public IActionResult GetMyProfile([FromQuery] string username)
        {
            if (string.IsNullOrEmpty(username)) return BadRequest("Thiếu username.");

            var user = _context.Users.FirstOrDefault(u => u.Username == username);
            if (user == null) return NotFound("Không tìm thấy user.");

            var customer = _context.Customers.FirstOrDefault(c => c.Email == username);

            return Ok(new
            {
                username = user.Username,
                fullName = user.FullName,
                role = user.Role,
                avatarUrl = user.AvatarUrl,
                phone = customer?.Phone ?? "",
                address = customer?.Address ?? ""
            });
        }

        // 6. POST: api/Users/upload-avatar
        [HttpPost("upload-avatar")]
        public async Task<IActionResult> UploadAvatar([FromForm] string username, IFormFile avatar)
        {
            if (string.IsNullOrEmpty(username)) return BadRequest("Thiếu username.");
            if (avatar == null || avatar.Length == 0) return BadRequest("Vui lòng chọn ảnh hợp lệ.");

            var user = _context.Users.FirstOrDefault(u => u.Username == username);
            if (user == null) return NotFound("Không tìm thấy tài khoản.");

            try
            {
                var uploadsFolder = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "images", "avatars");
                if (!Directory.Exists(uploadsFolder))
                {
                    Directory.CreateDirectory(uploadsFolder);
                }

                var uniqueFileName = Guid.NewGuid().ToString() + "_" + avatar.FileName;
                var filePath = Path.Combine(uploadsFolder, uniqueFileName);

                using (var fileStream = new FileStream(filePath, FileMode.Create))
                {
                    await avatar.CopyToAsync(fileStream);
                }

                user.AvatarUrl = "/images/avatars/" + uniqueFileName;
                _context.SaveChanges();

                return Ok(new { message = "Cập nhật ảnh đại diện thành công", avatarUrl = user.AvatarUrl });
            }
            catch (Exception ex)
            {
                return StatusCode(500, "Lỗi khi upload ảnh: " + ex.Message);
            }
        }

        // DTO cho cập nhật profile
        public class UpdateProfileRequest
        {
            public string Username { get; set; }
            public string FullName { get; set; }
            public string? Phone { get; set; }
            public string? Address { get; set; }
        }

        // 6. PUT: api/Users/update-profile
        [HttpPut("update-profile")]
        public IActionResult UpdateProfile([FromBody] UpdateProfileRequest request)
        {
            var user = _context.Users.FirstOrDefault(u => u.Username == request.Username);
            if (user == null) return NotFound(new { message = "Tài khoản không tồn tại." });

            // 1. Cập nhật bảng Users
            user.FullName = request.FullName;

            // 2. Cập nhật bảng Customers (Tạo mới nếu chưa có)
            var customer = _context.Customers.FirstOrDefault(c => c.Email == request.Username);
            if (customer == null)
            {
                customer = new Customer
                {
                    Email = request.Username,
                    FullName = request.FullName,
                    Phone = request.Phone,
                    Address = request.Address,
                    Password = "defaultPassword123" // Mật khẩu ảo do khách vãng lai
                };
                _context.Customers.Add(customer);
            }
            else
            {
                customer.FullName = request.FullName;
                customer.Phone = request.Phone;
                customer.Address = request.Address;
            }

            _context.SaveChanges();

            return Ok(new
            {
                message = "Cập nhật thông tin thành công.",
                user = new
                {
                    id = user.Id,
                    username = user.Username,
                    fullName = user.FullName,
                    role = user.Role,
                    phone = customer.Phone,
                    address = customer.Address
                }
            });
        }

        // DTO cho đổi mật khẩu
        public class UserChangePasswordRequest
        {
            public string Username { get; set; }
            public string OldPassword { get; set; }
            public string NewPassword { get; set; }
        }

        // 6. POST: api/Users/change-password
        [HttpPost("change-password")]
        public IActionResult ChangePassword([FromBody] UserChangePasswordRequest request)
        {
            var user = _context.Users.FirstOrDefault(u => u.Username == request.Username);
            if (user == null) return NotFound(new { message = "Tài khoản không tồn tại." });

            if (!BCrypt.Net.BCrypt.Verify(request.OldPassword, user.PasswordHash))
            {
                return BadRequest(new { message = "Mật khẩu hiện tại không chính xác." });
            }

            user.PasswordHash = BCrypt.Net.BCrypt.HashPassword(request.NewPassword);
            _context.SaveChanges();

            return Ok(new { message = "Đổi mật khẩu thành công." });
        }
    }
}