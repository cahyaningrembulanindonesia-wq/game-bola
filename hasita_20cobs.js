(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [];


(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.ignorePause = false;
	this.gotoAndPlay = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
	}
}).prototype = p = new cjs.MovieClip();
// symbols:



// stage content:
(lib.Untitled1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [0];
	this.isSingleFrame = false;
	// timeline functions:
	this.frame_0 = function() {
		if(this.isSingleFrame) {
			return;
		}
		if(this.totalFrames == 1) {
			this.isSingleFrame = true;
		}
		// ----- SETUP STAGE -----
		var stageWidth = stage.canvas.width;
		var stageHeight = stage.canvas.height;
		
		// ----- PHYSICS -----
		var gravity = 0.8;   // gaya gravitasi
		var bounce = -0.7;   // pantulan
		var friction = 0.98; // gesekan horizontal
		
		// ----- CREATE BALL -----
		function createBall(color, x, y) {
		    var ball = new createjs.Shape();
		    ball.graphics.beginFill(color).drawCircle(0, 0, 25);
		    ball.x = x;
		    ball.y = y;
		    ball.vx = (Math.random() * 10) - 5;
		    ball.vy = 0;
		    ball.dragging = false;
		
		    // --- enable drag ---
		    ball.on("mousedown", function(evt) {
		        this.dragging = true;
		        this.offset = {x: this.x - evt.stageX, y: this.y - evt.stageY};
		        this.vx = 0;
		        this.vy = 0;
		    });
		
		    ball.on("pressmove", function(evt) {
		        if (this.dragging) {
		            this.x = evt.stageX + this.offset.x;
		            this.y = evt.stageY + this.offset.y;
		        }
		    });
		
		    ball.on("pressup", function(evt) {
		        this.dragging = false;
		    });
		
		    stage.addChild(ball);
		    return ball;
		}
		
		// ----- CREATE BOX (EMBER) -----
		function createBox() {
		    var box = new createjs.Shape();
		    box.graphics.beginStroke("black").setStrokeStyle(3);
		    box.graphics.beginFill("#cccccc").drawRect(0, 0, 150, 100);
		    box.x = stageWidth/2 - 75;
		    box.y = stageHeight - 120;
		    stage.addChild(box);
		    return box;
		}
		
		// ----- OBJECTS -----
		var balls = [];
		balls.push(createBall("red", 100, 50));
		balls.push(createBall("yellow", 200, 100));
		balls.push(createBall("blue", 300, 150));
		
		var box = createBox();
		
		// ----- UPDATE LOOP -----
		createjs.Ticker.framerate = 60;
		createjs.Ticker.addEventListener("tick", tick);
		
		function tick(event) {
		    for (var i = 0; i < balls.length; i++) {
		        var b = balls[i];
		
		        if (!b.dragging) {
		            // apply physics
		            b.vy += gravity;
		            b.x += b.vx;
		            b.y += b.vy;
		        }
		
		        // collision lantai
		        if (b.y + 25 > stageHeight) {
		            b.y = stageHeight - 25;
		            b.vy *= bounce;
		            b.vx *= friction;
		        }
		
		        // collision dinding
		        if (b.x - 25 < 0) {
		            b.x = 25;
		            b.vx *= bounce;
		        }
		        if (b.x + 25 > stageWidth) {
		            b.x = stageWidth - 25;
		            b.vx *= bounce;
		        }
		
		        // collision sederhana dengan ember
		        if (b.x > box.x && b.x < box.x + 150 &&
		            b.y + 25 > box.y && b.y < box.y + 100 + 25) {
		            b.vy *= bounce;
		            b.y = box.y - 25;
		        }
		    }
		
		    stage.update();
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,0,0);
// library properties:
lib.properties = {
	id: 'CC58CDBC6AD37F45AEC7AD0F1F2A0FE8',
	width: 960,
	height: 640,
	fps: 24,
	color: "#F7E1AF",
	opacity: 1.00,
	manifest: [],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['CC58CDBC6AD37F45AEC7AD0F1F2A0FE8'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = window.innerWidth, ih=window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}
an.handleSoundStreamOnTick = function(event) {
	if(!event.paused){
		var stageChild = stage.getChildAt(0);
		if(!stageChild.paused || stageChild.ignorePause){
			stageChild.syncStreamSounds();
		}
	}
}
an.handleFilterCache = function(event) {
	if(!event.paused){
		var target = event.target;
		if(target){
			if(target.filterCacheList){
				for(var index = 0; index < target.filterCacheList.length ; index++){
					var cacheInst = target.filterCacheList[index];
					if((cacheInst.startFrame <= target.currentFrame) && (target.currentFrame <= cacheInst.endFrame)){
						cacheInst.instance.cache(cacheInst.x, cacheInst.y, cacheInst.w, cacheInst.h);
					}
				}
			}
		}
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;