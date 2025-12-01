using System.ComponentModel.DataAnnotations;

namespace AIprojectIdeaPitch.Models
{
    public class Idea
    {
        public int Id { get; set; }
        
        [Required]
        [StringLength(200)]
        public string Title { get; set; } = string.Empty;
        
        [Required]
        [StringLength(1000)]
        public string Description { get; set; } = string.Empty;
        
        [StringLength(100)]
        public string Category { get; set; } = string.Empty;
        
        public DateTime CreatedDate { get; set; } = DateTime.UtcNow;
        
        public DateTime UpdatedDate { get; set; } = DateTime.UtcNow;
        
        public int Votes { get; set; } = 0;
        
        [StringLength(100)]
        public string Author { get; set; } = string.Empty;
    }
}