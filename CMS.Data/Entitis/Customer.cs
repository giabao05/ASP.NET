/*
 * Sinh viên: Lê Gia Bảo
 * Mã sinh viên: 2123110193
 * Lớp: CCQ2311F
 * Ngày tạo: 15/5/2026
 * Mô tả: Thực hiện quản lí danh mục khách hàng
 * */
using System.ComponentModel.DataAnnotations;

namespace CMS.Data.Entitis
{
    public class Customer
    {
        [Key]
        public int Id { get; set; }

        [Display(Name = "Họ và tên")]
        [Required(ErrorMessage = "{0} là bắt buộc.")]
        [StringLength(100, ErrorMessage = "{0} không được quá {1} ký tự.")]
        public string FullName { get; set; } = string.Empty;

        [Display(Name = "Địa chỉ Email")]
        [Required(ErrorMessage = "{0} là bắt buộc.")]
        [EmailAddress(ErrorMessage = "Địa chỉ email không hợp lệ.")]
        public string Email { get; set; } = string.Empty;

        [Display(Name = "Số điện thoại")]
        [Phone(ErrorMessage = "Số điện thoại không hợp lệ.")]
        public string? Phone { get; set; }

        [Display(Name = "Địa chỉ")]
        public string? Address { get; set; }

        [Display(Name = "Mật khẩu")]
        [Required(ErrorMessage = "{0} là bắt buộc.")]
        [DataType(DataType.Password)]
        [MinLength(6, ErrorMessage = "{0} phải có ít nhất {1} ký tự.")]
        public string Password { get; set; } = string.Empty;

        public virtual ICollection<Order>? Orders { get; set; }
    }
}