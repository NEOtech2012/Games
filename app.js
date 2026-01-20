// ... (previous map and player variables remain)

const merchantPos = { x: 4, y: 5 };
let riddleSolved = false;

function draw() {
    ctx.clearRect(0,0, canvas.width, canvas.height);
    let currentMap = maps[currentLevel];

    // Draw Map Tiles
    for(let y=0; y<10; y++) {
        for(let x=0; x<10; x++) {
            if(currentMap[y][x] === 1) {
                ctx.fillStyle = "#14332a";
                ctx.fillRect(x*TILE_SIZE, y*TILE_SIZE, TILE_SIZE, TILE_SIZE);
            }
        }
    }

    // Draw Merchant (Only in Level 2)
    if(currentLevel === 1) {
        ctx.fillText("🧙‍♂️", merchantPos.x*TILE_SIZE+8, merchantPos.y*TILE_SIZE+30);
    }

    // Draw Key (Only show if not held AND if riddle is solved in Level 2)
    if(!hasKey) {
        if(currentLevel === 0 || (currentLevel === 1 && riddleSolved)) {
            ctx.fillText("🔑", keyPos.x*TILE_SIZE+8, keyPos.y*TILE_SIZE+30);
        }
    }

    // Draw Gate & Player (same as before)
    ctx.fillText("🔒", gatePos.x*TILE_SIZE+8, gatePos.y*TILE_SIZE+30);
    ctx.fillStyle = "#ff4757";
    ctx.beginPath();
    ctx.arc(player.x*TILE_SIZE+20, player.y*TILE_SIZE+20, 14, 0, Math.PI*2);
    ctx.fill();
}

window.addEventListener("keydown", e => {
    let nx = player.x;
    let ny = player.y;

    if(e.key === "ArrowUp") ny--;
    if(e.key === "ArrowDown") ny++;
    if(e.key === "ArrowLeft") nx--;
    if(e.key === "ArrowRight") nx++;

    // Prevent walking into Walls OR the Merchant
    if(maps[currentLevel][ny][nx] !== 1 && !(nx === merchantPos.x && ny === merchantPos.y)) {
        player.x = nx;
        player.y = ny;
    }

    // Interaction with Merchant
    if(currentLevel === 1 && !riddleSolved) {
        // Check if player is standing NEXT to merchant
        if(Math.abs(player.x - merchantPos.x) <= 1 && Math.abs(player.y - merchantPos.y) <= 1) {
            let answer = prompt("The Merchant speaks: 'I speak without a mouth and hear without ears. I have no body, but I come alive with wind. What am I?'");
            
            if(answer && answer.toLowerCase().includes("echo")) {
                alert("Merchant: 'Correct! The key has appeared behind me.'");
                riddleSolved = true;
            } else {
                alert("Merchant: 'Incorrect. Try again, traveler.'");
            }
        }
    }

    // Key Collection & Gate Logic (same as before)
    if(player.x === keyPos.x && player.y === keyPos.y && (currentLevel === 0 || riddleSolved)) {
        hasKey = true;
        document.getElementById("items").innerText = "Golden Key";
    }
    // ... rest of movement logic
    draw();
});