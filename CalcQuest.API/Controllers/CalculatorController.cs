using Microsoft.AspNetCore.Mvc;

namespace CalcQuest.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CalculatorController : ControllerBase
    {
        // ADDITION
        [HttpGet("add")]
        public IActionResult Add(int a, int b)
        {
            int result = a + b;

            return Ok(result);
        }

        // SUBTRACTION
        [HttpGet("subtract")]
        public IActionResult Subtract(int a, int b)
        {
            int result = a - b;

            return Ok(result);
        }

        // MULTIPLICATION
        [HttpGet("multiply")]
        public IActionResult Multiply(int a, int b)
        {
            int result = a * b;

            return Ok(result);
        }

        // DIVISION
        [HttpGet("divide")]
        public IActionResult Divide(int a, int b)
        {
            if (b == 0)
            {
                return BadRequest("Cannot divide by zero.");
            }

            double result = (double)a / b;

            return Ok(result);
        }

        // MODULUS
        [HttpGet("modulus")]
        public IActionResult Modulus(int a, int b)
        {
            if (b == 0)
            {
                return BadRequest("Cannot divide by zero.");
            }

            int result = a % b;

            return Ok(result);
        }
    }
}