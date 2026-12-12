using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Backend.Migrations
{
    /// <inheritdoc />
    public partial class FixDeleteCascade : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_SessionSignups_GameSessions_SessionID",
                table: "SessionSignups");

            migrationBuilder.AddForeignKey(
                name: "FK_SessionSignups_GameSessions_SessionID",
                table: "SessionSignups",
                column: "SessionID",
                principalTable: "GameSessions",
                principalColumn: "ID");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_SessionSignups_GameSessions_SessionID",
                table: "SessionSignups");

            migrationBuilder.AddForeignKey(
                name: "FK_SessionSignups_GameSessions_SessionID",
                table: "SessionSignups",
                column: "SessionID",
                principalTable: "GameSessions",
                principalColumn: "ID",
                onDelete: ReferentialAction.Cascade);
        }
    }
}
