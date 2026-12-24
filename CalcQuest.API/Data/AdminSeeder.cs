
using Microsoft.AspNetCore.Identity;
using CalcQuest.API.Models;

namespace CalcQuest.API.Data
{
    public static class AdminSeeder
    {
        public static async Task SeedAdminAsync(
            UserManager<ApplicationUser> userManager,
            IConfiguration configuration)
        {
            // GET ADMIN CREDENTIALS
            string email = configuration["Admin:Email"]!;
            string password = configuration["Admin:Password"]!;

            // FIND ADMIN
            var admin = await userManager.FindByEmailAsync(email);

            // CREATE ADMIN IF NOT EXISTS
            if (admin == null)
            {
                admin = new ApplicationUser
                {
                    UserName = email,
                    Email = email,
                    DisplayName = "CalcQuest Admin",
                    EmailConfirmed = true
                };

                var result = await userManager.CreateAsync(
                    admin,
                    password
                );

                if (!result.Succeeded)
                {
                    throw new Exception(
                        string.Join(", ",
                            result.Errors.Select(e => e.Description))
                    );
                }
            }

            // ASSIGN ADMIN ROLE
            if (!await userManager.IsInRoleAsync(admin, "Admin"))
            {
                var roleResult = await userManager.AddToRoleAsync(
                    admin,
                    "Admin"
                );

                if (!roleResult.Succeeded)
                {
                    throw new Exception(
                        string.Join(", ",
                            roleResult.Errors.Select(e => e.Description))
                    );
                }
            }
        }
    }
}
