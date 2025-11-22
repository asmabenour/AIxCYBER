$body = @{$body = @{username=\"john_doe\"; password=\"john123\"} | ConvertTo-Json; Invoke-RestMethod -Uri http://localhost:5003/api/login -Method POST -Body $body -ContentType \"application/json\"

    username = "john_doe"
    password = "john123"
} | ConvertTo-Json

Write-Host "Testing login for john_doe..." -ForegroundColor Cyan
$response = Invoke-RestMethod -Uri http://localhost:5003/api/login -Method POST -Body $body -ContentType "application/json"
$response | ConvertTo-Json
