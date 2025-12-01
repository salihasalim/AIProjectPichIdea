using AIprojectIdeaPitch.Data;
using AIprojectIdeaPitch.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace AIprojectIdeaPitch.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class IdeasController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public IdeasController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/ideas
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Idea>>> GetIdeas()
        {
            return await _context.Ideas.OrderByDescending(i => i.CreatedDate).ToListAsync();
        }

        // GET: api/ideas/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Idea>> GetIdea(int id)
        {
            var idea = await _context.Ideas.FindAsync(id);

            if (idea == null)
            {
                return NotFound();
            }

            return idea;
        }

        // POST: api/ideas
        [HttpPost]
        public async Task<ActionResult<Idea>> PostIdea(CreateIdeaDto createIdeaDto)
        {
            var idea = new Idea
            {
                Title = createIdeaDto.Title,
                Description = createIdeaDto.Description,
                Category = createIdeaDto.Category,
                Author = createIdeaDto.Author,
                CreatedDate = DateTime.UtcNow,
                UpdatedDate = DateTime.UtcNow
            };

            _context.Ideas.Add(idea);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetIdea), new { id = idea.Id }, idea);
        }

        // PUT: api/ideas/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutIdea(int id, UpdateIdeaDto updateIdeaDto)
        {
            var idea = await _context.Ideas.FindAsync(id);
            
            if (idea == null)
            {
                return NotFound();
            }

            if (!string.IsNullOrEmpty(updateIdeaDto.Title))
                idea.Title = updateIdeaDto.Title;
            
            if (!string.IsNullOrEmpty(updateIdeaDto.Description))
                idea.Description = updateIdeaDto.Description;
            
            if (!string.IsNullOrEmpty(updateIdeaDto.Category))
                idea.Category = updateIdeaDto.Category;

            idea.UpdatedDate = DateTime.UtcNow;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!IdeaExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return NoContent();
        }

        // DELETE: api/ideas/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteIdea(int id)
        {
            var idea = await _context.Ideas.FindAsync(id);
            if (idea == null)
            {
                return NotFound();
            }

            _context.Ideas.Remove(idea);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        // POST: api/ideas/5/vote
        [HttpPost("{id}/vote")]
        public async Task<ActionResult<Idea>> VoteForIdea(int id)
        {
            var idea = await _context.Ideas.FindAsync(id);
            
            if (idea == null)
            {
                return NotFound();
            }

            idea.Votes++;
            idea.UpdatedDate = DateTime.UtcNow;
            
            await _context.SaveChangesAsync();

            return idea;
        }

        private bool IdeaExists(int id)
        {
            return _context.Ideas.Any(e => e.Id == id);
        }
    }
}