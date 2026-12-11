using System;

using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Backend.Migrations
{
    /// <inheritdoc />
    public partial class SessionSignups : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "Datetime",
                table: "GameSessions",
                newName: "StartTime");

            migrationBuilder.CreateTable(
                name: "SessionSignups",
                columns: table => new
                {
                    SessionID = table.Column<Guid>(type: "TEXT", nullable: false),
                    MemberID = table.Column<Guid>(type: "TEXT", nullable: false),
                    BroughtGameID = table.Column<Guid>(type: "TEXT", nullable: true),
                    CreationDate = table.Column<DateTime>(type: "TEXT", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_SessionSignups", x => new { x.SessionID, x.MemberID });
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "SessionSignups");

            migrationBuilder.RenameColumn(
                name: "StartTime",
                table: "GameSessions",
                newName: "Datetime");
        }
    }
}
