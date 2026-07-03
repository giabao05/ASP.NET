using System.Threading.Tasks;
using CMS.Backend.Models;
using CMS.Backend.Services;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Configuration;

namespace CMS.Backend.Controllers.API
{
    [Route("api/[controller]")]
    [ApiController]
    public class ContactController : ControllerBase
    {
        private readonly IEmailService _emailService;
        private readonly IConfiguration _configuration;

        public ContactController(IEmailService emailService, IConfiguration configuration)
        {
            _emailService = emailService;
            _configuration = configuration;
        }

        [HttpPost("send")]
        public async Task<IActionResult> SendContactEmail([FromBody] ContactRequest request)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            try
            {
                var receiverEmail = _configuration["EmailSettings:SenderEmail"]; // Gửi email về chính hòm thư shop
                var subject = $"[BaoCMS SHOP] Liên hệ mới từ {request.Name}";
                var htmlMessage = $@"
                    <h3>Bạn có một tin nhắn liên hệ mới từ Website BaoCMS SHOP</h3>
                    <p><strong>Họ tên:</strong> {request.Name}</p>
                    <p><strong>Email:</strong> {request.Email}</p>
                    <p><strong>Số điện thoại:</strong> {request.Phone}</p>
                    <p><strong>Nội dung lời nhắn:</strong><br/>{request.Message.Replace("\n", "<br/>")}</p>
                    <hr/>
                    <p><small>Hệ thống tự động gửi thông báo này.</small></p>
                ";

                await _emailService.SendEmailAsync(receiverEmail, subject, htmlMessage);
                
                return Ok(new { message = "Gửi lời nhắn thành công. Chúng tôi sẽ liên hệ lại sớm nhất!" });
            }
            catch (System.Exception ex)
            {
                return StatusCode(500, new { message = "Lỗi khi gửi email. Vui lòng thử lại sau.", details = ex.Message });
            }
        }
    }
}
