(function (global) {
  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function clearFx(node) {
    if (node) node.innerHTML = "";
  }

  function el(tag, className, styles) {
    var node = document.createElement(tag);
    node.className = className;
    if (styles) {
      Object.keys(styles).forEach(function (key) {
        node.style.setProperty(key, styles[key]);
      });
    }
    return node;
  }

  function stripFxClasses(node) {
    if (!node) return;
    Array.prototype.slice.call(node.classList).forEach(function (c) {
      if (c.indexOf("fx-fx-") === 0) node.classList.remove(c);
    });
  }

  function buildAdMare(stage, ambient) {
    var i;
    for (i = 0; i < 16; i++) {
      stage.appendChild(
        el("span", "fx-bubble", {
          left: rand(4, 92) + "%",
          bottom: rand(-5, 20) + "%",
          width: rand(8, 22) + "px",
          height: rand(8, 22) + "px",
          "--dur": rand(7, 14) + "s",
          "--delay": rand(0, 8) + "s",
          "--drift": rand(-40, 40) + "px",
        })
      );
    }
    for (i = 0; i < 3; i++) {
      ambient.appendChild(
        el("div", "fx-wave", {
          "--y": 6 + i * 10 + "%",
          "--dur": 6 + i * 1.5 + "s",
          "--delay": i * 0.8 + "s",
        })
      );
    }
  }

  function buildEntwurf(stage, ambient) {
    ambient.appendChild(el("div", "fx-grid"));
    var i;
    for (i = 0; i < 10; i++) {
      stage.appendChild(
        el("span", "fx-shape", {
          left: rand(5, 90) + "%",
          top: rand(-10, 30) + "%",
          "--size": rand(12, 26) + "px",
          "--dur": rand(7, 13) + "s",
          "--delay": rand(0, 6) + "s",
          "--dx": rand(-50, 50) + "px",
        })
      );
    }
  }

  function buildExpergo(stage, ambient) {
    var i;
    for (i = 0; i < 4; i++) {
      ambient.appendChild(
        el("span", "fx-ring", {
          left: rand(20, 70) + "%",
          top: rand(20, 60) + "%",
          width: rand(80, 180) + "px",
          height: rand(80, 180) + "px",
          "--dur": rand(5, 8) + "s",
          "--delay": rand(0, 4) + "s",
        })
      );
    }
    for (i = 0; i < 12; i++) {
      stage.appendChild(
        el("span", "fx-particle", {
          left: rand(8, 90) + "%",
          top: rand(10, 85) + "%",
          "--size": rand(6, 14) + "px",
          "--dur": rand(8, 14) + "s",
          "--delay": rand(0, 5) + "s",
          "--dx": rand(-30, 30) + "px",
          "--dy": rand(-50, -10) + "px",
        })
      );
    }
  }

  function buildMidsummer(stage, ambient) {
    var i;
    for (i = 0; i < 10; i++) {
      ambient.appendChild(
        el("span", "fx-ray", {
          "--rot": i * 36 + "deg",
          "--delay": (i * 0.1).toFixed(2) + "s",
        })
      );
    }
    for (i = 0; i < 18; i++) {
      stage.appendChild(
        el("span", "fx-particle", {
          left: rand(5, 95) + "%",
          top: rand(5, 90) + "%",
          "--size": rand(2, 5) + "px",
          "--dur": rand(2.5, 4.5) + "s",
          "--delay": rand(0, 3) + "s",
        })
      );
    }
  }

  function buildBreak(stage, ambient) {
    var i;
    for (i = 0; i < 9; i++) {
      stage.appendChild(
        el("span", "fx-shard", {
          left: rand(0, 80) + "%",
          top: rand(5, 70) + "%",
          "--w": rand(30, 90) + "px",
          "--rot": rand(-35, 35) + "deg",
          "--dur": rand(5, 9) + "s",
          "--delay": rand(0, 5) + "s",
        })
      );
    }
    for (i = 0; i < 14; i++) {
      ambient.appendChild(
        el("span", "fx-particle", {
          left: rand(10, 90) + "%",
          top: rand(30, 90) + "%",
          "--dur": rand(3, 5.5) + "s",
          "--delay": rand(0, 4) + "s",
          "--dx": rand(-20, 20) + "px",
        })
      );
    }
  }

  function buildStickOut(stage, ambient) {
    var i;
    for (i = 0; i < 28; i++) {
      ambient.appendChild(
        el("span", "fx-star", {
          left: rand(2, 98) + "%",
          top: rand(2, 95) + "%",
          "--size": rand(2, 4) + "px",
          "--dur": rand(2, 4) + "s",
          "--delay": rand(0, 3) + "s",
        })
      );
    }
    for (i = 0; i < 3; i++) {
      stage.appendChild(
        el("span", "fx-streak", {
          left: rand(5, 40) + "%",
          top: rand(10, 50) + "%",
          "--len": rand(60, 120) + "px",
          "--dur": rand(4.5, 7) + "s",
          "--delay": rand(0, 5) + "s",
        })
      );
    }
  }

  function buildForward(stage, ambient) {
    ambient.appendChild(el("span", "fx-ring"));
    var i;
    for (i = 0; i < 12; i++) {
      stage.appendChild(
        el("span", "fx-streak", {
          left: rand(0, 40) + "%",
          top: rand(15, 85) + "%",
          "--len": rand(80, 180) + "px",
          "--dur": rand(1.8, 3.2) + "s",
          "--delay": rand(0, 2.5) + "s",
        })
      );
    }
  }

  function buildBlueValentine(stage, ambient) {
    var i;
    for (i = 0; i < 18; i++) {
      stage.appendChild(
        el("span", "fx-crystal", {
          left: rand(2, 96) + "%",
          top: rand(-10, 20) + "%",
          "--size": rand(3, 7) + "px",
          "--dur": rand(8, 14) + "s",
          "--delay": rand(0, 8) + "s",
          "--drift": rand(-40, 40) + "px",
        })
      );
    }
    for (i = 0; i < 5; i++) {
      ambient.appendChild(
        el("span", "fx-particle", {
          left: rand(15, 80) + "%",
          top: rand(35, 75) + "%",
          "--dur": rand(3.5, 6) + "s",
          "--delay": rand(0, 3) + "s",
        })
      );
    }
  }

  function buildHeavySerenade(stage, ambient) {
    var i;
    for (i = 0; i < 5; i++) {
      stage.appendChild(
        el("span", "fx-staff", {
          top: 18 + i * 14 + "%",
          "--dur": rand(10, 16) + "s",
          "--delay": rand(0, 3) + "s",
        })
      );
    }
    for (i = 0; i < 14; i++) {
      stage.appendChild(
        el("span", "fx-note", {
          left: rand(4, 94) + "%",
          top: rand(10, 85) + "%",
          "--size": rand(8, 14) + "px",
          "--dur": rand(5, 9) + "s",
          "--delay": rand(0, 5) + "s",
        })
      );
    }
    for (i = 0; i < 4; i++) {
      ambient.appendChild(
        el("span", "fx-particle", {
          left: rand(20, 75) + "%",
          top: rand(30, 70) + "%",
          "--dur": rand(4, 7) + "s",
          "--delay": rand(0, 3) + "s",
        })
      );
    }
  }

  var builders = {
    "ad-mare": buildAdMare,
    entwurf: buildEntwurf,
    expergo: buildExpergo,
    midsummer: buildMidsummer,
    break: buildBreak,
    "stick-out": buildStickOut,
    forward: buildForward,
    "blue-valentine": buildBlueValentine,
    "heavy-serenade": buildHeavySerenade,
    kiss: buildExpergo,
    "funky-glitter": buildMidsummer,
    yds: buildExpergo,
    "high-horse": buildForward,
    mexe: buildMidsummer,
    "tic-tic": buildBreak,
  };

  function applyAlbumFx(albumId) {
    var stage = document.getElementById("fxStage");
    var ambient = document.getElementById("ambientFx");
    var album = document.getElementById("album");
    if (!stage || !ambient || !album) return;

    clearFx(stage);
    clearFx(ambient);
    stripFxClasses(document.body);
    stripFxClasses(album);

    var fxClass = "fx-fx-" + albumId;
    document.body.classList.add(fxClass);
    album.classList.add(fxClass);

    var reduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    var build = builders[albumId] || builders["blue-valentine"];
    build(stage, ambient);
  }

  global.applyAlbumFx = applyAlbumFx;
})(window);
