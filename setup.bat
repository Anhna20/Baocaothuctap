# ================================
# NODE PROJECT SETUP MENU
# ================================

function Install-Node {
    Write-Host "Installing Node.js..."
    Invoke-WebRequest https://nodejs.org/dist/v20.11.1/node-v20.11.1-x64.msi -OutFile node.msi
    Start-Process msiexec.exe -Wait -ArgumentList '/i node.msi /quiet /norestart'
    Remove-Item node.msi
    $env:Path += ";C:\Program Files\nodejs\"
    Write-Host "Node installed"
}

function Check-Node {
    Write-Host "Checking Node & NPM..."
    node -v
    npm -v
}

function Install-Dependencies {
    Write-Host "Installing dependencies..."
    cd F:\DEVCODE\WebQLNS\hr-management-system
    npm install
}

function Open-Port {
    Write-Host "Opening port 3000..."
    netsh advfirewall firewall add rule name="Node3000" dir=in action=allow protocol=TCP localport=3000
}

function Start-Server {
    Write-Host "Starting server..."
    cd F:\DEVCODE\WebQLNS\hr-management-system
    node server.js
}

function Full-Setup {
    Install-Node
    Check-Node
    Install-Dependencies
    Open-Port
    Start-Server
}

# ================================
# MENU
# ================================

while ($true) {
    Write-Host ""
    Write-Host "========= SETUP MENU ========="
    Write-Host "1. Install Node.js"
    Write-Host "2. Check Node & NPM"
    Write-Host "3. Install Dependencies"
    Write-Host "4. Open Port 3000"
    Write-Host "5. Start Server"
    Write-Host "6. Full Setup (All in one)"
    Write-Host "0. Exit"
    Write-Host "=============================="

    $choice = Read-Host "Select option"

    switch ($choice) {
        "1" { Install-Node }
        "2" { Check-Node }
        "3" { Install-Dependencies }
        "4" { Open-Port }
        "5" { Start-Server }
        "6" { Full-Setup }
        "0" { break }
        default { Write-Host "Invalid option" }
    }
}