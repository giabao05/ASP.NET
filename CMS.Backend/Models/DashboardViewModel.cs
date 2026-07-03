using System.Collections.Generic;
using CMS.Data.Entitis;

namespace CMS.Backend.Models
{
    public class DashboardViewModel
    {
        public int TotalOrders { get; set; }
        public int TotalProducts { get; set; }
        public int TotalCustomers { get; set; }
        public decimal TotalRevenue { get; set; }

        // Dữ liệu cho biểu đồ (12 tháng trong năm hiện tại)
        public List<decimal> MonthlyRevenue { get; set; } = new List<decimal>(new decimal[12]);

        public List<Order> RecentOrders { get; set; } = new List<Order>();
        public List<ProductSalesViewModel> TopSellingProducts { get; set; } = new List<ProductSalesViewModel>();
    }

    public class ProductSalesViewModel
    {
        public int ProductId { get; set; }
        public string ProductName { get; set; }
        public string ImageUrl { get; set; }
        public int TotalQuantitySold { get; set; }
        public decimal TotalRevenue { get; set; }
    }
}
