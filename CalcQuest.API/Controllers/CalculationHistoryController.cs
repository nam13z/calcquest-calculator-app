using Microsoft.AspNetCore.Mvc;
using CalcQuest.API.Models;
using CalcQuest.API.Services;
using Microsoft.AspNetCore.Authorization;

namespace CalcQuest.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class CalculationHistoryController : ControllerBase
    {
        private readonly ICalculationHistoryService _historyService;

        public CalculationHistoryController(
            ICalculationHistoryService historyService)
        {
            _historyService = historyService;
        }

        // GET: api/CalculationHistory
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var history = await _historyService.GetAllAsync();

            return Ok(history);
        }

        // POST: api/CalculationHistory
        [HttpPost]
        public async Task<IActionResult> Save(
            [FromBody] CalculationHistory calculation)
        {
            var savedCalculation =
                await _historyService.SaveAsync(calculation);

            return Ok(savedCalculation);
        }
    }
}