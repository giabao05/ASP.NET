using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Hosting;
using CMS.Data;
using CMS.Data.Entitis;
using System.Linq;
using Microsoft.EntityFrameworkCore;

namespace CMS.Backend.Controllers
{
    public class CategoryProductsController : Controller
    {
        private readonly ApplicationDbContext _context;
        private readonly IWebHostEnvironment _env;

        public CategoryProductsController(ApplicationDbContext context, IWebHostEnvironment env)
        {
            _context = context;
            _env = env;
        }

        // 1. GET: Danh sách
        public IActionResult Index()
        {
            return View(_context.CategoryProducts.ToList());
        }

        // 2. GET: Form tạo mới
        public IActionResult Create() => View();

        // 3. POST: Xử lý lưu dữ liệu
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Create(CategoryProduct category, IFormFile? ImageFile)
        {
            ModelState.Remove("Products");
            ModelState.Remove("ImageUrl");

            if (!ModelState.IsValid) return View(category);

            // Xử lý upload ảnh từ máy tính
            if (ImageFile != null && ImageFile.Length > 0)
            {
                var uploadsFolder = Path.Combine(_env.WebRootPath, "images", "category-products");
                Directory.CreateDirectory(uploadsFolder);

                var uniqueFileName = Guid.NewGuid().ToString() + Path.GetExtension(ImageFile.FileName);
                var filePath = Path.Combine(uploadsFolder, uniqueFileName);

                using (var stream = new FileStream(filePath, FileMode.Create))
                {
                    await ImageFile.CopyToAsync(stream);
                }

                category.ImageUrl = "/images/category-products/" + uniqueFileName;
            }

            _context.CategoryProducts.Add(category);
            await _context.SaveChangesAsync();

            TempData["Success"] = "Thêm danh mục thành công!";
            return RedirectToAction(nameof(Index));
        }

        // 4. GET: Form sửa
        public IActionResult Edit(int id)
        {
            var category = _context.CategoryProducts.Find(id);
            if (category == null) return NotFound();
            return View(category);
        }

        // 5. POST: Lưu thay đổi
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Edit(int id, CategoryProduct category, IFormFile? ImageFile)
        {
            if (id != category.Id) return NotFound();

            ModelState.Remove("Products");
            ModelState.Remove("ImageUrl");

            if (!ModelState.IsValid) return View(category);

            var existingCategory = _context.CategoryProducts.Find(id);
            if (existingCategory == null) return NotFound();

            existingCategory.Name = category.Name;
            existingCategory.Description = category.Description;

            // Xử lý upload ảnh mới từ máy tính (nếu có)
            if (ImageFile != null && ImageFile.Length > 0)
            {
                var uploadsFolder = Path.Combine(_env.WebRootPath, "images", "category-products");
                Directory.CreateDirectory(uploadsFolder);

                var uniqueFileName = Guid.NewGuid().ToString() + Path.GetExtension(ImageFile.FileName);
                var filePath = Path.Combine(uploadsFolder, uniqueFileName);

                using (var stream = new FileStream(filePath, FileMode.Create))
                {
                    await ImageFile.CopyToAsync(stream);
                }

                existingCategory.ImageUrl = "/images/category-products/" + uniqueFileName;
            }
            // Nếu không chọn file mới → giữ nguyên ảnh cũ trong DB

            await _context.SaveChangesAsync();
            TempData["Success"] = "Cập nhật danh mục thành công!";
            return RedirectToAction(nameof(Index));
        }

        // 6. POST: Xử lý xóa danh mục
        [HttpPost, ActionName("Delete")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> DeleteConfirmed(int id)
        {
            var category = await _context.CategoryProducts.FindAsync(id);
            if (category != null)
            {
                _context.CategoryProducts.Remove(category);
                await _context.SaveChangesAsync();
                TempData["Success"] = "Xóa danh mục thành công!";
            }
            return RedirectToAction(nameof(Index));
        }
    }
}