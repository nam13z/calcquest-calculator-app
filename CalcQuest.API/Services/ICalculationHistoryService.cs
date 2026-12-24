using CalcQuest.API.Models;

namespace CalcQuest.API.Services
{
    public interface ICalculationHistoryService
    {
        Task<List<CalculationHistory>> GetAllAsync();

        Task<CalculationHistory> SaveAsync(CalculationHistory calculation);
    }
}