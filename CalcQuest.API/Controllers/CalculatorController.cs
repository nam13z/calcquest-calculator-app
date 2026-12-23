using Microsoft.AspNetCore.Mvc;

namespace CalcQuest.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CalculatorController : ControllerBase
    {
        [HttpGet("add")]
        public IActionResult Add(int a, int b)
        {
            int result = a + b;

            return Ok(result);
        }
    }
}