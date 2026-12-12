## Base Runtime Image
FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS base
EXPOSE 8080
WORKDIR /app

## .NET SDK 10.0 image
FROM mcr.microsoft.com/dotnet/sdk:10.0-alpine AS restore
WORKDIR /src
COPY API/*.csproj .
RUN dotnet restore

## Build from Restore
FROM restore AS build
COPY API/. .
RUN dotnet build --no-restore -o /app/build

## Publish API
FROM build AS publish
RUN dotnet publish --no-restore -o /app/publish

## Runtime Image
FROM base AS final
COPY --from=publish /app/publish .
ENV ASPNETCORE_ENVIRONMENT=Development
ENTRYPOINT ["dotnet", "API.dll"]
