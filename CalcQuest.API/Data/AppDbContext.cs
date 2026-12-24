using Microsoft.EntityFrameworkCore;
using CalcQuest.API.Models;

namespace CalcQuest.API.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options)
            : base(options)
        {
        }

        public DbSet<CalculationHistory> CalculationHistories { get; set; }
    }
}