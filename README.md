# Introduction
A basic website for sharing games and organizing gaming sessions through a shared network.

# Team Setup
To run database commands with PostgreSQL, add the following key-value pair to `appsettings.Development.json`:

```json
"ConnectionStrings": {
    "Default": "Host=127.0.0.1;Username=postgres;Password=SomeTestingPassword"
}
```

To view the database, install the `PostgreSQL` and `Database Client JDBC` extensions in VSCode.