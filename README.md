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
