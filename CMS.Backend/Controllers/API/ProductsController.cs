using Microsoft.AspNetCore.Mvc;
using CMS.Data;
using CMS.Data.Entitis;
using Microsoft.EntityFrameworkCore;
using System.IO;
using System;
using Microsoft.AspNetCore.Http;

namespace CMS.Backend.Controllers.API
{
    [Route("api/Products")]
    [ApiController]
    public class ProductsApiController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public ProductsApiController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/Products - Lấy danh sách sản phẩm có phân trang và tìm kiếm
        [HttpGet]
        public IActionResult GetAll([FromQuery] string search = "", [FromQuery] int page = 1, [FromQuery] int limit = 8, [FromQuery] decimal? minPrice = null, [FromQuery] decimal? maxPrice = null)
        {
            var query = _context.Products
                .Include(p => p.CategoryProduct)
                .AsQueryable();

            // Tìm kiếm theo tên hoặc mô tả
            if (!string.IsNullOrEmpty(search))
            {
                query = query.Where(p => p.Name.Contains(search) || (p.Description != null && p.Description.Contains(search)));
            }

            // Lọc theo khoảng giá
            if (minPrice.HasValue)
            {
                query = query.Where(p => p.Price >= minPrice.Value);
            }
            if (maxPrice.HasValue)
            {
                query = query.Where(p => p.Price <= maxPrice.Value);
            }

            int totalItems = query.Count();
            int totalPages = (int)Math.Ceiling(totalItems / (double)limit);

            var products = query
                .OrderByDescending(p => p.Id)
                .Skip((page - 1) * limit)
                .Take(limit)
                .ToList();

            return Ok(new 
            {
                items = products,
                pagination = new 
                {
                    totalItems = totalItems,
                    totalPages = totalPages,
                    currentPage = page,
                    pageSize = limit
                }
            });
        }

        // GET: api/ApiProducts/{id}
        [HttpGet("{id}")]
        public IActionResult GetById(int id)
        {
            var product = _context.Products
                .Include(p => p.CategoryProduct)
                .FirstOrDefault(p => p.Id == id);

            if (product == null)
                return NotFound(new { message = "Không tìm thấy sản phẩm." });

            return Ok(product);
        }

        // POST: api/ApiProducts
        [HttpPost]
        public IActionResult Create(Product product)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            _context.Products.Add(product);
            _context.SaveChanges();

            return CreatedAtAction(nameof(GetById), new { id = product.Id }, product);
        }

        // PUT: api/ApiProducts/{id}
        [HttpPut("{id}")]
        public IActionResult Update(int id, Product product)
        {
            var existingProduct = _context.Products.Find(id);
            if (existingProduct == null)
                return NotFound();

            existingProduct.Name = product.Name;
            existingProduct.Description = product.Description;
            existingProduct.Price = product.Price;
            existingProduct.StockQuantity = product.StockQuantity;
            existingProduct.ImageUrl = product.ImageUrl;
            existingProduct.CategoryProductId = product.CategoryProductId;

            _context.SaveChanges();
            return Ok(existingProduct);
        }

        // DELETE: api/ApiProducts/{id}
        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            var product = _context.Products.Find(id);
            if (product == null)
                return NotFound();

            _context.Products.Remove(product);
            _context.SaveChanges();

            return Ok(new { message = "Đã xóa sản phẩm thành công." });
        }

        // GET: api/Products/featured - Lấy sản phẩm nổi bật dựa trên lượt mua (đơn hàng đã thanh toán)
        [HttpGet("featured")]
        public IActionResult GetFeatured([FromQuery] int limit = 3)
        {
            // Lọc ra các OrderDetail thuộc về Order có Status >= 1 (Đã thanh toán hoặc đã giao xong)
            var topProducts = _context.OrderDetails
                .Include(od => od.Order)
                .Where(od => od.Order != null && (od.Order.Status == 1 || od.Order.Status == 2))
                .GroupBy(od => od.ProductId)
                .Select(g => new
                {
                    ProductId = g.Key,
                    TotalQuantity = g.Sum(od => od.Quantity)
                })
                .OrderByDescending(x => x.TotalQuantity)
                .Take(limit)
                .ToList();

            var productIds = topProducts.Select(tp => tp.ProductId).ToList();

            var products = new List<Product>();
            foreach (var id in productIds)
            {
                var p = _context.Products
                    .Include(x => x.CategoryProduct)
                    .FirstOrDefault(x => x.Id == id);
                if (p != null)
                {
                    products.Add(p);
                }
            }

            // Sắp xếp lại danh sách sản phẩm theo đúng thứ tự lượt mua giảm dần
            var sortedProducts = products
                .OrderBy(p => productIds.IndexOf(p.Id))
                .ToList();

            return Ok(new
            {
                items = sortedProducts
            });
        }

        // POST: api/Products/search-by-image
        // Tìm kiếm sản phẩm bằng cách so sánh mã Hash của ảnh tải lên với ảnh trong server
        [HttpPost("search-by-image")]
        public async Task<IActionResult> SearchByImage(IFormFile image)
        {
            if (image == null || image.Length == 0)
            {
                return BadRequest(new { message = "Vui lòng chọn một hình ảnh để tìm kiếm." });
            }

            try
            {
                using var md5 = System.Security.Cryptography.MD5.Create();
                
                // Đọc file tải lên và tạo hash
                using var uploadStream = image.OpenReadStream();
                var uploadHashBytes = md5.ComputeHash(uploadStream);
                var uploadHash = BitConverter.ToString(uploadHashBytes).Replace("-", "").ToLowerInvariant();

                var products = await _context.Products.ToListAsync();
                var webRootPath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot");

                foreach (var product in products)
                {
                    if (string.IsNullOrEmpty(product.ImageUrl)) continue;

                    // Đường dẫn vật lý của file ảnh sản phẩm
                    var filePath = Path.Combine(webRootPath, product.ImageUrl.TrimStart('/').Replace('/', Path.DirectorySeparatorChar));
                    
                    if (System.IO.File.Exists(filePath))
                    {
                        using var fileStream = System.IO.File.OpenRead(filePath);
                        var fileHashBytes = md5.ComputeHash(fileStream);
                        var fileHash = BitConverter.ToString(fileHashBytes).Replace("-", "").ToLowerInvariant();

                        if (uploadHash == fileHash)
                        {
                            // Tìm thấy sản phẩm khớp
                            return Ok(new { success = true, product = product });
                        }
                    }
                }

                // Không tìm thấy sản phẩm nào khớp hoàn toàn
                return Ok(new { success = false, message = "Không tìm thấy sản phẩm nào khớp với hình ảnh này. Vui lòng thử hình ảnh gốc của sản phẩm." });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Đã xảy ra lỗi trong quá trình xử lý ảnh.", details = ex.Message });
            }
        }
    }
}