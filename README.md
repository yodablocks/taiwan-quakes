# Taiwan Quakes

Animated maps of the earthquakes felt in Taiwan, one year at a time, from 2020 onward.

Each year plays in 75 seconds. Circle size is magnitude, color is depth. There are two maps per year: the officially numbered earthquakes, and every felt earthquake reported by the Central Weather Administration (CWA). The interface is in French.

| Year | Felt | Last number | M6 or more |
|---|---|---|---|
| 2020 | 349 | 074 | 5 |
| 2021 | 496 | 113 | 4 |
| 2022 | 836 | 184 | 14 |
| 2023 | 466 | 085 | 4 |
| 2024 | 2182 | 514 | 11 |
| 2025 | 666 | 156 | 7 |
| 2026 | 337 | 084 | 2 |

## Screenshots

April 2024, a few days after the Hualien earthquake, while the animation plays:

![April 2024: aftershocks around Hualien](images/2024-april.png)

Every felt earthquake of 2024, at the end of the year:

![2024: 2182 felt earthquakes](images/2024.png)

The other years:

| | |
|---|---|
| [![2020](images/2020.png)](images/2020.png)<br>**2020**: 349 felt | [![2021](images/2021.png)](images/2021.png)<br>**2021**: 496 felt |
| [![2022](images/2022.png)](images/2022.png)<br>**2022**: 836 felt | [![2023](images/2023.png)](images/2023.png)<br>**2023**: 466 felt |
| [![2025](images/2025.png)](images/2025.png)<br>**2025**: 666 felt | [![2026](images/2026.png)](images/2026.png)<br>**2026**: 337 felt |

## Why I made this

I wanted to see how earthquakes in Taiwan have changed from year to year since 2020. Not as a list of numbers, but on a map, with each one appearing where and when it happened.

In Taiwan, earthquakes and typhoons are the two natural events people talk about most. This project is my way of keeping track of one of them. I will add 2027 and 2028 once those years are over.

These maps are not meant to make Taiwan look like a dangerous place. They show something people here live with, mostly without thinking about it. The same goes for those of us who came from abroad. The first time you feel the ground move, it takes you by surprise. Then, little by little, it becomes part of everyday life.

## 為什麼做這個專案

我想看看從 2020 年以來，台灣的地震每年有什麼變化。不是看一串數字，而是在地圖上，看到每一個地震在什麼時候、什麼地方出現。

在台灣，地震和颱風是大家最常談到的兩種自然現象。這個專案是我持續關注地震的方式。等 2027 年和 2028 年過完，我也會把資料加進來。

做這些地圖，不是要讓人覺得台灣很危險，而是想呈現這裡的人習以為常、平常不太會去想的一件事。對我們這些從國外來的人也一樣：第一次感覺到地面在搖，會嚇一跳，後來就慢慢變成日常生活的一部分。

## View

Open `docs/index.html` in a browser. The pages are self-contained and work offline.

## Add a year

Needs Node 20 or later, no packages.

```
node src/fetch.mjs 2027
node src/build.mjs
```

Clean data is written to `data/quakes-YEAR.csv` and `.json`.

## What gets a number

The CWA numbers an earthquake when its magnitude is 4.0 or more and the shaking reaches set intensity levels at its stations. Depth is not a criterion. A few numbered events are below 4.0: the rule lets the CWA make exceptions.

## Known limits

- Felt earthquakes only. Microearthquakes detected only by instruments are not included.
- Some distant events fall outside the map frame. They are in the list and the data.
- CWA data is kept as published. Number 020 appears twice in 2024, and the 3 April 2024 Hualien earthquake is listed at 7.1.
- The series starts in 2020 because the CWA changed its intensity scale on 1 January 2020.

## License

The code is under the MIT License. The data and boundaries keep the terms of their sources, below.

## Sources

- Earthquakes: [Central Weather Administration, Seismological Center](https://scweb.cwa.gov.tw/en-us/earthquake/data), reused under its [open information terms](https://scweb.cwa.gov.tw/en-us/page/intro/82). This project is not endorsed by the CWA.
- County boundaries: [geoBoundaries](https://www.geoboundaries.org/), from the National Land Surveying and Mapping Center, CC BY 4.0.
