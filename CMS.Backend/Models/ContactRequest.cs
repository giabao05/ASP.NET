using System.ComponentModel.DataAnnotations;

namespace CMS.Backend.Models
{
    public class ContactRequest
    {
        [Required(ErrorMessage = "Vui lòng nhập họ và tên")]
        public string Name { get; set; }

        [Required(ErrorMessage = "Vui lòng nhập email")]
        [EmailAddress(ErrorMessage = "Email không hợp lệ")]
        public string Email { get; set; }

        public string Phone { get; set; }

        [Required(ErrorMessage = "Vui lòng nhập nội dung lời nhắn")]
        public string Message { get; set; }
    }
}
