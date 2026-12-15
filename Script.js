const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

const cx = 250;
const cy = 250;
const r = 230;

let h, m, s;
function getTime() {
    let dClock = new Date();
    h = dClock.getHours();
    m = dClock.getMinutes();
    s = dClock.getSeconds();
}

function drawClock() {
    ctx.beginPath();
    ctx.fillStyle = '#ddd';
    ctx.lineWidth = 3;
    ctx.arc(cx, cy, r, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
    let j = 0;
    for (let i = 0; i <= 60; i++) {
        angle = (i * 360 / 60) * Math.PI / 180;
        if (i === 0 || i % 5 === 0) {
            ctx.beginPath();
            ctx.lineWidth = 4;
            ctx.moveTo(cx + Math.sin(angle) * (r - 8), cy + Math.cos(angle) * (r - 8));
            ctx.lineTo(cx + Math.sin(angle) * (r - 30), cy + Math.cos(angle) * (r - 30));
            ctx.stroke();
            ctx.fillStyle = 'black';
            ctx.font = '32px serif';
            ctx.textBaseline = 'middle';
            ctx.textAlign = 'center';
            if (i !== 0) {
                ctx.fillText(j, cx + Math.sin(angle) * (r - 55), cy - Math.cos(angle) * (r - 55));
                ctx.fill();
            }
            j = j + 1;
        } else {
            ctx.beginPath();
            ctx.lineWidth = 1;
            ctx.moveTo(cx + Math.sin(angle) * (r - 8), cy + Math.cos(angle) * (r - 8));
            ctx.lineTo(cx + Math.sin(angle) * (r - 18), cy + Math.cos(angle) * (r - 18));
            ctx.stroke();
        }
    }

    ctx.beginPath();
    ctx.strokeStyle = '#999';
    ctx.fillStyle = '#aaa'
    ctx.arc(cx, cy, 40, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    
    getTime();
    ctx.beginPath();
    ctx.strokeStyle = 'black';
    ctx.lineWidth = 8;
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + (r - 115) * Math.sin(Math.PI / 180 * ((h * (360 / 12)) + (m * 360 / (12 * 60)))), cy - (r - 115) * Math.cos(Math.PI / 180 * ((h * (360 / 12)) + (m * 360 / (12 * 60)))));
    ctx.stroke();

    ctx.beginPath();
    ctx.strokeStyle = 'black';
    ctx.lineWidth = 5;
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + (r - 75) * Math.sin(Math.PI / 180 * ((m * (360 / 60)) + (s * 360 / (60 * 60)))), cy - (r - 75) * Math.cos(Math.PI / 180 * ((m * (360 / 60)) + (s * 360 / (60 * 60)))));
    ctx.stroke();

    ctx.beginPath();
    ctx.strokeStyle = 'red';
    ctx.lineWidth = 2;
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + (r - 90) * Math.sin(Math.PI / 180 * (s * (360 / 60))), cy - (r - 90) * Math.cos(Math.PI / 180 * (s * (360 / 60))));
    ctx.stroke();

    ctx.beginPath();
    ctx.strokeStyle = '#333'
    ctx.lineWidth = 2;
    ctx.fillStyle = '#555';
    ctx.arc(cx, cy, 12.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
}

setInterval(drawClock, 1000);






