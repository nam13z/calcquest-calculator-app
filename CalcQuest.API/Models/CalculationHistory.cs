namespace CalcQuest.API.Models
{
    public class CalculationHistory
    {
        public int Id { get; set; }

        public double FirstOperand { get; set; }

        public double SecondOperand { get; set; }

        public string Operator { get; set; } = string.Empty;

        public double Result { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}