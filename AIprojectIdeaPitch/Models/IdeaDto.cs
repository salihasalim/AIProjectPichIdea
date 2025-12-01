using System.ComponentModel.DataAnnotations;

namespace AIprojectIdeaPitch.Models
{
    public class CreateIdeaDto
    {
        [Required]
        [StringLength(200)]
        public string Title { get; set; } = string.Empty;
        
        [Required]
        [StringLength(1000)]
        public string Description { get; set; } = string.Empty;
        
        [StringLength(100)]
        public string Category { get; set; } = string.Empty;
        
        [StringLength(100)]
        public string Author { get; set; } = string.Empty;
    }
    
    public class UpdateIdeaDto
    {
        [StringLength(200)]
        public string? Title { get; set; }
        
        [StringLength(1000)]
        public string? Description { get; set; }
        
        [StringLength(100)]
        public string? Category { get; set; }
    }
}