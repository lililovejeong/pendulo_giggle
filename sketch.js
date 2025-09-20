const Engine = Matter.Engine;
const World = Matter.World;
const Bodies = Matter.Bodies;
const Constraint = Matter.Constraint;

var engine, world;
var box1
var ground
var ball, rope

function setup(){
    var canvas = createCanvas(1500,650);
  //createSprite(400, 200, 50, 50);
  engine = Engine.create();
  world = engine.world;

  ground = new Ground(900,600,1000,20);
  ground2 = new Ground(100,400,600,20);

  //torre 1 
  box1 = new Box(900,100,70,70);
  box2 = new Box(900,100,70,70);
  box3 = new Box(900,100,70,70);
  box4 = new Box(900,100,70,70);
  box5 = new Box(900,100,70,70);
  box6 = new Box(900,100,70,70);
  box7 = new Box(900,100,70,70);
  box8 = new Box(900,100,70,70);

  //torre 2
  box9 = new Box(750,100,70,70);
  box10 = new Box(750,100,70,70);
  box11 = new Box(750,100,70,70);
  box12 = new Box(750,100,70,70);
  box13 = new Box(750,100,70,70);
  box14 = new Box(750,100,70,70);
  box15 = new Box(750,100,70,70);

  //torre 3
  box16 = new Box(700,100,70,70);
  box17 = new Box(700,100,70,70);
  box18 = new Box(700,100,70,70);
  box19 = new Box(700,100,70,70);
  box20 = new Box(700,100,70,70);
  box21 = new Box(700,100,70,70);
  box22 = new Box(700,100,70,70);

  ball = new Ball(200, 150, 80, 80);
  rope = new Rope(ball.body, { x: 500, y: 20 });

}

function draw(){
    background(180);
    Engine.update(engine);
    ground.display()
    ground2.display()

    box1.display()
    box2.display()
    box3.display()
    box4.display()
    box5.display()
    box6.display()
    box7.display()
    box8.display()

    box9.display()
    box10.display()
    box11.display()
    box12.display()
    box13.display()
    box14.display()
    box15.display()

    box16.display()
    box17.display()
    box18.display()
    box19.display()
    box20.display()
    box21.display()
    box22.display()

    ball.display()
    rope.display()
}

function mouseDragged(){
  Matter.Body.setPosition(ball.body, {x: mouseX, y:mouseY});
}