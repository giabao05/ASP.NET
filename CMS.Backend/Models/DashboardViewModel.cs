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
    }
}
