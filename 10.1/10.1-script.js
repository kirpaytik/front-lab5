const app = new PIXI.Application({
    width: 800,
    height: 600,
    backgroundColor: 0x202020
});

document.body.appendChild(app.view);

const rectangle = new PIXI.Graphics();

rectangle.beginFill(0x3498db);
rectangle.drawRect(-50, -50, 100, 100);
rectangle.endFill();

rectangle.x = app.screen.width / 2;
rectangle.y = app.screen.height / 2;

app.stage.addChild(rectangle);
app.ticker.add(() => {
    rectangle.rotation += 0.02;
});
