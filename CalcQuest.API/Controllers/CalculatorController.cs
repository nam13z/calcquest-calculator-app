using Microsoft.AspNetCore.Mvc;

namespace CalcQuest.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CalculatorController : ControllerBase
    {
        // ADDITION
        [HttpGet("add")]
        public IActionResult Add(double a, double b)
        {
            double result = a + b;

            return Ok(result);
        }

        // SUBTRACTION
        [HttpGet("subtract")]
        public IActionResult Subtract(double a, double b)
        {
            double result = a - b;

            return Ok(result);
        }

        // MULTIPLICATION
        [HttpGet("multiply")]
        public IActionResult Multiply(double a, double b)
        {
            double result = a * b;

            return Ok(result);
        }

        // DIVISION
        [HttpGet("divide")]
        public IActionResult Divide(double a, double b)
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
        public IActionResult Modulus(double a, double b)
        {
            if (b == 0)
            {
                return BadRequest("Cannot divide by zero.");
            }

            double result = a % b;

            return Ok(result);
        }
    }
}