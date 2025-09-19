const body = document.getElementById("body");
const main = document.getElementById("main");

const height = 500;
const width = 1000;
const evolutionSpeed = 10;

let baseHue = Math.floor(Math.random() * 360);

//function to generate random variations of the random color
const RandomColorVariationsGenerator = (baseHue) => {
  const saturation = Math.floor(Math.random() * 20) + 70;
  const lightness = Math.floor(Math.random() * 20) + 40;

  return `hsl(${baseHue}, ${saturation}%, ${lightness}%)`;
};

const colors = Array.from({length: 9}, () => RandomColorVariationsGenerator(baseHue));

//the function that determines the coordinates of the span
const spanCordsFunc = (spanID) => {
  const spanIDfr = Number(spanID);
  let spanX = 0;
  let spanY = 0;

  if (spanIDfr <= 99) {
    spanX = spanIDfr;
    spanY = 0;
  } else if (spanIDfr > 99) {
    spanX = spanIDfr % 100;
    spanY = Math.floor(spanIDfr / 100);
  }
  return { spanX, spanY };
};

//the function to determine the nighbours of a span
const spanNeighboursFunc = (spanCords) => {
  return [
    { X: spanCords.spanX - 1, Y: spanCords.spanY - 1 },
    { X: spanCords.spanX, Y: spanCords.spanY - 1 },
    { X: spanCords.spanX + 1, Y: spanCords.spanY - 1 },

    { X: spanCords.spanX - 1, Y: spanCords.spanY },
    { X: spanCords.spanX + 1, Y: spanCords.spanY },

    { X: spanCords.spanX - 1, Y: spanCords.spanY + 1 },
    { X: spanCords.spanX, Y: spanCords.spanY + 1 },
    { X: spanCords.spanX + 1, Y: spanCords.spanY + 1 },
  ];
};

//the function that let the span change its state based on its previous one
const spanStateUpdater = (spanId) => {
  const currentSpan = document.getElementById(spanId);
  const currentSpanCords = spanCordsFunc(spanId);

  const currentSpanNeighbours = spanNeighboursFunc(currentSpanCords);

  for (let i = 0; i < currentSpanNeighbours.length; i++) {
    const id = cordsToId(currentSpanNeighbours[i]);

    const currentSpan = document.getElementById(id);

    if (currentSpan) {
      if (currentSpan.style.backgroundColor === "white") {
        currentSpan.style.backgroundColor =
          colors[Math.floor(Math.random() * 3)];
      } else {
        currentSpan.style.backgroundColor = "white";
      }
    }
  }

  if (currentSpan) {
    if (currentSpan.style.backgroundColor === "white") {
      currentSpan.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    } else {
      currentSpan.style.backgroundColor = "white";
    }
  }
};

//function that returns coords to id
const cordsToId = (cords) => {
  return cords.Y * 100 + cords.X;
};

//randomly set a span into a color
const randomSpanUpdater = () => {
  const randomNumber = Math.floor((Math.random() * height * width) / 100);
  spanStateUpdater(randomNumber);
};

//The main function that generates the grid with the sub spans
const generateTheGrid = () => {
  for (let i = 0; i < (height * width) / 100; i++) {
    const newSpan = document.createElement("span");
    newSpan.classList.add("live-pixel");
    newSpan.style.backgroundColor = "white";
    newSpan.id = i;
    main.appendChild(newSpan);

    newSpan.addEventListener("click", () => {
      spanID = newSpan.id;

      const spanCords = spanCordsFunc(spanID);
      console.log(spanCords);
      spanStateUpdater(spanID);
    });
  }
};

generateTheGrid();

//constantly updates a random pixel
setInterval(() => {
  randomSpanUpdater();
}, evolutionSpeed);
