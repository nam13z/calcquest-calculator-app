using CalcQuest.API.Data;
using CalcQuest.API.Models;
using Microsoft.EntityFrameworkCore;

namespace CalcQuest.API.Services
{
    public class CalculationHistoryService : ICalculationHistoryService
    {
        private readonly AppDbContext _context;

        public CalculationHistoryService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<List<CalculationHistory>> GetAllAsync()
        {
            return await _context.CalculationHistories
                .OrderByDescending(c => c.CreatedAt)
                .ToListAsync();
        }

        public async Task<CalculationHistory> SaveAsync(
            CalculationHistory calculation)
        {
            _context.CalculationHistories.Add(calculation);

            await _context.SaveChangesAsync();

            return calculation;
        }
    }
}