{\rtf1\ansi\ansicpg1252\cocoartf2709
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 let x;\
let y;\
\
function setup() \{\
  createCanvas(400, 400);\
  x = random(400);\
  x = int(x);\
  y = random(400);\
  y = int(y);\
\}\
\
function draw() \{\
  background(220);\
  x = x + random(-5,5);\
  y = y + random(-5,5);\
  x = constrain(x,0,400);\
  y = constrain(y,0,400);\
  let distancia;\
  distancia = dist(mouseX, mouseY, x, y);\
  circle(mouseX, mouseY, distancia);\
  //circle(x, y, 10);\
\
  if (distancia < 3) \{\
    text("Encontrei!", 200, 200);\
    noLoop();\
  \}\
\}\
}