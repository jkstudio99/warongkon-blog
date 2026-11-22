import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

export interface DesignProcessStep {
  step: string;
  summary: string;
}

export interface CountryFlagItem {
  name: string;
  src: string;
}

interface BentoInteractiveProps {
  portraitSrc: string;
  portraitSrcSet?: string;
  countryFlags: CountryFlagItem[];
  designProcessSteps: DesignProcessStep[];
}

const FRAMER_PRINCIPLES = [
  {
    "id": "1396996240",
    "label": "Alignment",
    "svgInner": "<path d=\"M 3.57 32.13 C 1.598 32.13 0 30.532 0 28.56 L 0 3.57 C 0 1.598 1.598 0 3.57 0 L 74.36 0 C 76.332 0 77.93 1.598 77.93 3.57 L 77.93 28.56 C 77.93 30.532 76.332 32.13 74.36 32.13 Z\" fill=\"rgb(192, 193, 255)\" transform=\"translate(45.11 34.89)\"></path><path d=\"M 3.57 32.13 C 1.598 32.13 0 30.532 0 28.56 L 0 3.57 C 0 1.598 1.598 0 3.57 0 L 39.91 0 C 41.882 0 43.48 1.598 43.48 3.57 L 43.48 28.56 C 43.48 30.532 41.882 32.13 39.91 32.13 Z\" fill=\"rgb(127, 131, 255)\" transform=\"translate(45.11 81.05)\"></path><path d=\"M 0 105.43 L 0 0\" fill=\"transparent\" stroke-linecap=\"round\" stroke-linejoin=\"miter\" stroke-miterlimit=\"10\" stroke-width=\"8.94\" stroke=\"rgb(225, 224, 255)\" transform=\"translate(33.63 23.31)\"></path>"
  },
  {
    "id": "1618416939",
    "label": "Colors",
    "svgInner": "<g fill=\"transparent\" transform=\"translate(10.9 15.76)\"><g fill=\"transparent\"><g fill=\"transparent\"><g fill=\"transparent\"><path d=\"M 72.64 36.32 C 72.64 56.37 56.38 72.63 36.32 72.63 C 16.26 72.63 0 56.37 0 36.32 C 0 32.79 0.5 29.38 1.44 26.16 C 5.23 13.14 16.11 3.13 29.64 0.62 C 31.8 0.21 34.04 0 36.32 0 C 38.6 0 40.84 0.21 43 0.62 C 56.52 3.13 67.41 13.14 71.2 26.16 C 72.14 29.38 72.64 32.79 72.64 36.32 Z\" fill=\"rgb(83, 226, 85)\"></path></g><path d=\"M 72.64 36.32 C 72.64 56.37 56.38 72.63 36.32 72.63 C 16.26 72.63 0 56.37 0 36.32 C 0 32.79 0.5 29.38 1.44 26.16 C 5.23 13.14 16.11 3.13 29.64 0.62 C 31.8 0.21 34.04 0 36.32 0 C 38.6 0 40.84 0.21 43 0.62 C 56.52 3.13 67.41 13.14 71.2 26.16 C 72.14 29.38 72.64 32.79 72.64 36.32 Z\" fill=\"rgb(135, 169, 255)\" transform=\"translate(55.56 0)\"></path><path d=\"M 72.64 36.32 C 72.64 56.37 56.38 72.63 36.32 72.63 C 16.26 72.63 0 56.37 0 36.32 C 0 32.79 0.5 29.38 1.44 26.16 C 5.23 13.14 16.11 3.13 29.64 0.62 C 31.8 0.21 34.04 0 36.32 0 C 38.6 0 40.84 0.21 43 0.62 C 56.52 3.13 67.41 13.14 71.2 26.16 C 72.14 29.38 72.64 32.79 72.64 36.32 Z\" fill=\"rgb(255, 85, 69)\" transform=\"translate(27.45 45.85)\"></path><path d=\"M 41.56 0.62 C 40.19 5.32 37.89 9.64 34.88 13.34 C 28.23 21.53 18.07 26.78 6.68 26.78 C 4.4 26.78 2.16 26.57 0 26.16 C 3.79 13.14 14.67 3.13 28.2 0.62 C 30.36 0.21 32.6 0 34.88 0 C 37.16 0 39.4 0.21 41.56 0.62 Z\" fill=\"rgb(49, 197, 60)\" transform=\"translate(28.88 45.85)\"></path><path d=\"M 41.56 26.16 C 39.4 26.57 37.16 26.78 34.88 26.78 C 23.49 26.78 13.33 21.54 6.68 13.34 C 3.67 9.64 1.37 5.32 0 0.62 C 2.16 0.21 4.4 0 6.68 0 C 8.96 0 11.2 0.21 13.36 0.62 C 26.88 3.13 37.77 13.14 41.56 26.16 Z\" fill=\"rgb(28, 111, 250)\" transform=\"translate(57.08 45.85)\"></path></g></g></g>"
  },
  {
    "id": "1312339513",
    "label": "Consistency",
    "svgInner": "<path d=\"M 0 0 L 99.3 0\" fill=\"transparent\" stroke-linecap=\"round\" stroke-linejoin=\"miter\" stroke-miterlimit=\"10\" stroke-width=\"8.94\" stroke=\"rgb(184, 255, 181)\" transform=\"translate(25.35 34.22)\"></path><path d=\"M 0 0 L 99.3 0\" fill=\"transparent\" stroke-linecap=\"round\" stroke-linejoin=\"miter\" stroke-miterlimit=\"10\" stroke-width=\"8.94\" stroke=\"rgb(83, 226, 85)\" transform=\"translate(25.35 61.41)\"></path><path d=\"M 0 0 L 99.3 0\" fill=\"transparent\" stroke-linecap=\"round\" stroke-linejoin=\"miter\" stroke-miterlimit=\"10\" stroke-width=\"8.94\" stroke=\"rgb(184, 255, 181)\" transform=\"translate(25.35 88.59)\"></path><path d=\"M 0 0 L 99.3 0\" fill=\"transparent\" stroke-linecap=\"round\" stroke-linejoin=\"miter\" stroke-miterlimit=\"10\" stroke-width=\"8.94\" stroke=\"rgb(83, 226, 85)\" transform=\"translate(25.35 115.78)\"></path>"
  },
  {
    "id": "336139874",
    "label": "Typography",
    "svgInner": "<path d=\"M 0 102.64 L 0 0 L 102.64 0 L 102.64 102.64 Z\" fill=\"transparent\" stroke-linecap=\"round\" stroke-linejoin=\"miter\" stroke-miterlimit=\"10\" stroke-width=\"4\" stroke=\"rgb(255, 218, 213)\" transform=\"translate(23.68 23.68)\"></path><path d=\"M 0 7.6 C 0 3.403 3.403 0 7.6 0 C 11.797 0 15.2 3.403 15.2 7.6 C 15.2 11.797 11.797 15.2 7.6 15.2 C 3.403 15.2 0 11.797 0 7.6 Z\" fill=\"rgb(255, 138, 123)\" transform=\"translate(118.72 16.08)\"></path><path d=\"M 0 7.6 C 0 3.403 3.403 0 7.6 0 C 11.797 0 15.2 3.403 15.2 7.6 C 15.2 11.797 11.797 15.2 7.6 15.2 C 3.403 15.2 0 11.797 0 7.6 Z\" fill=\"rgb(255, 138, 123)\" transform=\"translate(16.08 16.08)\"></path><path d=\"M 0 7.6 C 0 3.403 3.403 0 7.6 0 C 11.797 0 15.2 3.403 15.2 7.6 C 15.2 11.797 11.797 15.2 7.6 15.2 C 3.403 15.2 0 11.797 0 7.6 Z\" fill=\"rgb(255, 138, 123)\" transform=\"translate(118.72 118.72)\"></path><path d=\"M 0 7.6 C 0 3.403 3.403 0 7.6 0 C 11.797 0 15.2 3.403 15.2 7.6 C 15.2 11.797 11.797 15.2 7.6 15.2 C 3.403 15.2 0 11.797 0 7.6 Z\" fill=\"rgb(255, 138, 123)\" transform=\"translate(16.08 118.72)\"></path><path d=\"M 30.82 4.47 L 30.82 46.46 C 30.82 46.99 30.86 47.43 30.94 47.78 C 31.02 48.13 31.22 48.43 31.54 48.7 C 31.86 48.97 32.31 49.19 32.9 49.38 C 33.48 49.57 34.31 49.74 35.38 49.9 C 36.18 50.06 36.58 50.51 36.58 51.26 C 36.58 51.42 36.57 51.66 36.54 51.98 C 36.51 52.3 36.47 52.56 36.42 52.78 C 34.72 52.67 32.89 52.58 30.95 52.5 C 29 52.42 27.29 52.38 25.8 52.38 C 24.31 52.38 22.54 52.42 20.65 52.5 C 18.76 52.58 16.96 52.67 15.26 52.78 C 15.15 52.57 15.09 52.3 15.06 51.98 C 15.03 51.66 15.02 51.42 15.02 51.26 C 15.02 50.89 15.09 50.58 15.22 50.34 C 15.35 50.1 15.71 49.93 16.3 49.82 C 18.27 49.55 19.51 49.19 20.01 48.74 C 20.51 48.29 20.77 47.53 20.77 46.46 L 20.77 4.47 L 13.74 4.47 C 12.25 4.47 10.99 4.62 9.95 4.91 C 8.91 5.2 8.01 5.65 7.23 6.27 C 6.45 6.89 5.77 7.68 5.16 8.66 C 4.55 9.65 3.92 10.83 3.28 12.22 C 3.07 12.7 2.67 12.94 2.08 12.94 C 1.76 12.94 1.39 12.87 0.96 12.74 C 0.53 12.61 0.21 12.49 0 12.38 C 0.37 11.1 0.69 9.97 0.96 8.98 C 1.23 8 1.44 7.02 1.6 6.07 C 1.81 4.85 1.97 3.75 2.08 2.8 C 2.19 1.84 2.32 1.15 2.48 0.72 C 2.69 0.24 3.12 0 3.76 0 C 4.34 0 5.5 0.08 7.23 0.24 C 8.96 0.4 11.05 0.48 13.5 0.48 L 38.09 0.48 C 40.48 0.48 42.55 0.4 44.28 0.24 C 46.01 0.08 47.19 0 47.83 0 C 48.41 0 48.84 0.24 49.11 0.72 C 49.27 1.15 49.39 1.84 49.47 2.8 C 49.55 3.76 49.72 4.85 49.99 6.07 C 50.15 7.03 50.35 8 50.59 8.98 C 50.83 9.97 51.16 11.1 51.59 12.38 C 51.32 12.49 50.99 12.61 50.59 12.74 C 50.19 12.87 49.83 12.94 49.51 12.94 C 48.92 12.94 48.5 12.7 48.23 12.22 C 47.59 10.84 46.96 9.65 46.35 8.66 C 45.74 7.68 45.04 6.88 44.27 6.27 C 43.5 5.66 42.59 5.21 41.55 4.91 C 40.51 4.62 39.28 4.47 37.84 4.47 L 30.81 4.47 Z\" fill=\"rgb(255, 138, 123)\" transform=\"translate(50.26 47.26)\"></path>"
  },
  {
    "id": "3578051979",
    "label": "Visual Cues",
    "svgInner": "<path d=\"M 6.68 0 L 33.14 0 C 36.83 0 39.82 2.99 39.82 6.68 L 39.82 33.14 C 39.82 36.83 36.83 39.82 33.14 39.82 L 6.68 39.82 C 2.99 39.82 0 36.83 0 33.14 L 0 6.68 C 0 2.99 2.99 0 6.68 0 Z\" fill=\"rgb(255, 122, 227)\" transform=\"translate(91.18 91.18)\"></path><path d=\"M 0 22.4 C 0 10.03 10.03 0 22.4 0 C 34.77 0 44.8 10.03 44.8 22.4 C 44.8 34.77 34.77 44.8 22.4 44.8 C 10.03 44.8 0 34.77 0 22.4 Z\" fill=\"rgb(255, 122, 227)\" transform=\"translate(18.99 19)\"></path><path d=\"M 9.95 4.97 L 9.95 22.39 C 9.95 27.89 14.41 32.35 19.91 32.35 L 39.82 32.35 C 42.57 32.35 44.8 34.58 44.8 37.33 L 44.8 37.33 C 44.8 40.08 42.57 42.31 39.82 42.31 L 19.91 42.31 C 8.91 42.31 0 33.39 0 22.4 L 0 4.98 C 0 2.23 2.23 0 4.98 0 L 4.98 0 C 7.73 0 9.96 2.23 9.96 4.98 Z\" fill=\"rgb(255, 215, 240)\" transform=\"translate(36.42 73.76)\"></path>"
  },
  {
    "id": "3018392324",
    "label": "Hierarchy",
    "svgInner": "<path d=\"M 9.64 54.69 C 4.316 54.69 0 50.374 0 45.05 L 0 9.64 C 0 4.316 4.316 0 9.64 0 L 103.2 0 C 108.524 0 112.84 4.316 112.84 9.64 L 112.84 45.05 C 112.84 50.374 108.524 54.69 103.2 54.69 Z\" fill=\"rgb(177, 197, 255)\" transform=\"translate(14.85 15.42)\"></path><path d=\"M 0 0 L 46.46 0\" fill=\"transparent\" stroke-linecap=\"round\" stroke-linejoin=\"miter\" stroke-miterlimit=\"10\" stroke-width=\"8.94\" stroke=\"rgb(177, 197, 255)\" transform=\"translate(20.64 106.06)\"></path><path d=\"M 0 0 L 46.46 0\" fill=\"transparent\" stroke-linecap=\"round\" stroke-linejoin=\"miter\" stroke-miterlimit=\"10\" stroke-width=\"8.94\" stroke=\"rgb(177, 197, 255)\" transform=\"translate(20.64 122.82)\"></path><path d=\"M 0 0 L 82.59 0\" fill=\"transparent\" stroke-linecap=\"round\" stroke-linejoin=\"miter\" stroke-miterlimit=\"10\" stroke-width=\"8.94\" stroke=\"rgb(89, 140, 255)\" transform=\"translate(20.64 89.29)\"></path>"
  },
  {
    "id": "2408592050",
    "label": "proximity",
    "svgInner": "<path d=\"M 0 14.29 C 0 6.398 6.398 0 14.29 0 C 22.182 0 28.58 6.398 28.58 14.29 C 28.58 22.182 22.182 28.58 14.29 28.58 C 6.398 28.58 0 22.182 0 14.29 Z\" fill=\"rgb(255, 223, 146)\" transform=\"translate(20.23 25.3)\"></path><path d=\"M 0 14.29 C 0 6.398 6.398 0 14.29 0 C 22.182 0 28.58 6.398 28.58 14.29 C 28.58 22.182 22.182 28.58 14.29 28.58 C 6.398 28.58 0 22.182 0 14.29 Z\" fill=\"rgb(255, 223, 146)\" transform=\"translate(20.23 60.71)\"></path><path d=\"M 0 14.29 C 0 6.398 6.398 0 14.29 0 C 22.182 0 28.58 6.398 28.58 14.29 C 28.58 22.182 22.182 28.58 14.29 28.58 C 6.398 28.58 0 22.182 0 14.29 Z\" fill=\"rgb(255, 223, 146)\" transform=\"translate(20.23 96.12)\"></path><path d=\"M 0 14.29 C 0 6.398 6.398 0 14.29 0 C 22.182 0 28.58 6.398 28.58 14.29 C 28.58 22.182 22.182 28.58 14.29 28.58 C 6.398 28.58 0 22.182 0 14.29 Z\" fill=\"rgb(255, 223, 146)\" transform=\"translate(52.83 25.3)\"></path><path d=\"M 0 14.29 C 0 6.398 6.398 0 14.29 0 C 22.182 0 28.58 6.398 28.58 14.29 C 28.58 22.182 22.182 28.58 14.29 28.58 C 6.398 28.58 0 22.182 0 14.29 Z\" fill=\"rgb(255, 223, 146)\" transform=\"translate(52.83 60.71)\"></path><path d=\"M 0 14.29 C 0 6.398 6.398 0 14.29 0 C 22.182 0 28.58 6.398 28.58 14.29 C 28.58 22.182 22.182 28.58 14.29 28.58 C 6.398 28.58 0 22.182 0 14.29 Z\" fill=\"rgb(255, 223, 146)\" transform=\"translate(52.83 96.12)\"></path><path d=\"M 0 14.29 C 0 6.398 6.398 0 14.29 0 C 22.182 0 28.58 6.398 28.58 14.29 C 28.58 22.182 22.182 28.58 14.29 28.58 C 6.398 28.58 0 22.182 0 14.29 Z\" fill=\"rgb(211, 165, 0)\" transform=\"translate(101.19 25.3)\"></path><path d=\"M 0 14.29 C 0 6.398 6.398 0 14.29 0 C 22.182 0 28.58 6.398 28.58 14.29 C 28.58 22.182 22.182 28.58 14.29 28.58 C 6.398 28.58 0 22.182 0 14.29 Z\" fill=\"rgb(211, 165, 0)\" transform=\"translate(101.19 60.71)\"></path><path d=\"M 0 14.29 C 0 6.398 6.398 0 14.29 0 C 22.182 0 28.58 6.398 28.58 14.29 C 28.58 22.182 22.182 28.58 14.29 28.58 C 6.398 28.58 0 22.182 0 14.29 Z\" fill=\"rgb(211, 165, 0)\" transform=\"translate(101.19 96.12)\"></path>"
  }
];

const FRAMER_CURSOR_PATH = "M 20.129 4.044 C 20.403 4.275 20.677 4.507 20.952 4.738 C 21.483 5.187 22.013 5.639 22.541 6.093 C 23.421 6.847 24.316 7.581 25.212 8.315 C 27.544 10.227 29.867 12.15 32.159 14.112 C 33.104 14.918 34.069 15.698 35.041 16.472 C 35.926 17.191 36.791 17.934 37.658 18.676 C 38.441 19.346 39.236 20.002 40.041 20.645 C 41.129 21.512 42.186 22.41 43.243 23.315 C 44.026 23.985 44.821 24.641 45.627 25.284 C 46.714 26.15 47.771 27.049 48.828 27.953 C 49.611 28.623 50.406 29.28 51.212 29.923 C 52.3 30.789 53.357 31.688 54.413 32.592 C 55.196 33.262 55.991 33.918 56.797 34.561 C 57.885 35.428 58.942 36.326 59.998 37.231 C 60.782 37.901 61.576 38.557 62.382 39.2 C 63.329 39.954 64.254 40.732 65.174 41.519 C 66.263 42.45 67.367 43.363 68.487 44.256 C 70.11 45.563 71.713 46.893 73.309 48.233 L 73.709 48.566 C 75.711 50.248 77.46 52.159 77.923 54.825 C 78.177 57.84 77.876 60.507 75.903 62.92 C 74.133 64.869 72.196 66.216 69.5 66.412 C 68.125 66.471 66.75 66.462 65.374 66.455 C 64.863 66.457 64.353 66.459 63.843 66.462 C 62.505 66.47 61.167 66.47 59.83 66.468 C 57.691 66.467 55.553 66.473 53.414 66.483 C 52.673 66.485 51.932 66.484 51.191 66.482 C 44.917 66.485 39.379 67.606 34.699 72.159 C 33.652 73.317 32.72 74.571 31.785 75.821 L 31.364 76.381 C 30.606 77.392 29.85 78.405 29.098 79.42 C 27.964 80.947 26.814 82.461 25.663 83.975 C 24.783 85.132 23.911 86.296 23.049 87.467 C 18.941 93.028 18.941 93.028 15.273 93.887 C 12.342 94.215 9.736 93.889 7.305 92.117 C 5.358 90.475 4.043 88.364 3.617 85.831 C 3.568 85.191 3.529 84.555 3.499 83.915 L 3.469 83.333 C 3.436 82.691 3.405 82.048 3.374 81.406 L 3.304 80.02 C 3.241 78.759 3.178 77.498 3.116 76.237 C 3.05 74.893 2.983 73.55 2.915 72.206 C 2.816 70.221 2.717 68.236 2.619 66.251 C 2.437 62.595 2.253 58.939 2.068 55.283 C 1.818 50.347 1.571 45.41 1.328 40.473 C 1.19 37.675 1.051 34.877 0.908 32.08 C 0.78 29.566 0.655 27.051 0.532 24.537 C 0.468 23.227 0.403 21.917 0.335 20.608 C 0.272 19.394 0.213 18.181 0.155 16.967 C 0.134 16.527 0.112 16.087 0.088 15.647 C -0.147 11.27 -0.093 7.308 2.638 3.647 C 7.77 -2.051 14.945 -0.412 20.129 4.044 Z";

const FRAMER_LANG_SVG_INNER = "<g fill=\"transparent\" transform=\"translate(-61 8.01)\"><path d=\"M 0 0 L 46.794 0 L 93.587 0\" fill=\"transparent\" stroke=\"#e2e2e2\" stroke-linecap=\"butt\" stroke-linejoin=\"bevel\" stroke-width=\"14.06\" transform=\"translate(69 22.554)\"></path><path d=\"M 0 22.554 L 0.316 0\" fill=\"transparent\" stroke=\"#e2e2e2\" stroke-linecap=\"butt\" stroke-linejoin=\"bevel\" stroke-width=\"14.06\" transform=\"translate(115.794 0)\"></path><path d=\"M 65.329 0 C 65.329 0 54.407 56.875 0 89.218\" fill=\"transparent\" stroke=\"#e2e2e2\" stroke-linecap=\"butt\" stroke-linejoin=\"bevel\" stroke-width=\"14.06\" transform=\"translate(79.635 22.554)\"></path><path d=\"M 0 26.644 L 101.72 19.792 L 94.828 0 C 94.828 0 104.363 27.383 137.367 53.287\" fill=\"transparent\" stroke=\"#e2e2e2\" stroke-linecap=\"butt\" stroke-linejoin=\"bevel\" stroke-width=\"14.06\" transform=\"translate(0 42.955)\"></path><path d=\"M 0 71.252 L 30.689 0 L 60.163 70.643\" fill=\"transparent\" stroke=\"#e2e2e2\" stroke-linecap=\"butt\" stroke-linejoin=\"bevel\" stroke-width=\"14.06\" transform=\"translate(142.837 62.748)\"></path><path d=\"M 0 0 L 42.236 0\" fill=\"transparent\" stroke=\"#e2e2e2\" stroke-linecap=\"butt\" stroke-linejoin=\"bevel\" stroke-width=\"14.06\" transform=\"translate(152.256 112.685)\"></path></g>";

function AnimatedCount({
  target,
  suffix = "+",
  suffixColor = "#ea6c11",
  durationMs = 1500,
}: {
  target: number;
  suffix?: string;
  suffixColor?: string;
  durationMs?: number;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const [count, setCount] = useState(0);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!inView || hasAnimated.current) return;
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) {
      setCount(target);
      return;
    }
    hasAnimated.current = true;
    const startVal = 0;
    const startTime = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const elapsed = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setCount(Math.round(startVal + (target - startVal) * eased));
      if (elapsed < 1) {
        raf = window.requestAnimationFrame(tick);
      }
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [inView, target, durationMs]);

  return (
    <span ref={ref} className="inline-flex items-baseline">
      <span>{count}</span>
      <span style={{ color: suffixColor }}>{suffix}</span>
    </span>
  );
}

function FramerCursor({
  fill,
  name,
  align = "left",
  size = 19,
  stroke = "#ffffff",
}: {
  fill: string;
  name?: string;
  align?: "left" | "right";
  size?: number;
  stroke?: string;
}) {
  const isRight = align === "right";
  return (
    <div
      className="pointer-events-none relative select-none"
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 106 106"
        style={{ width: size, height: size }}
        className={`block drop-shadow-[0_2px_4px_rgba(0,0,0,0.16)] ${isRight ? "rotate-[60deg]" : ""}`}
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d={FRAMER_CURSOR_PATH}
          fill={fill}
          stroke={stroke}
          strokeWidth="8"
          strokeMiterlimit="10"
          transform="translate(18 6)"
        />
      </svg>
      {name && (
        <span
          className={`absolute top-[16px] inline-flex h-[32px] items-center whitespace-nowrap rounded-full border-[1.5px] border-white px-3.5 font-sans text-[14px] font-semibold leading-none text-white shadow-[0_1px_1px_rgba(0,0,0,0.18),0_2px_3px_rgba(0,0,0,0.16),0_10px_10px_-4px_rgba(0,0,0,0.06)] ${isRight ? "right-[9px]" : "left-[6px]"}`}
          style={{ backgroundColor: fill }}
        >
          {name}
        </span>
      )}
    </div>
  );
}

function PortraitSwirlCard({ src, srcSet }: { src: string; srcSet?: string }) {
  const [swirl, setSwirl] = useState({ x: 50, y: 50, active: false });

  return (
    <div
      className="relative h-full w-full overflow-hidden bg-[#231f1d]"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        setSwirl({ x, y, active: true });
      }}
      onMouseLeave={() => setSwirl((s) => ({ ...s, active: false }))}
    >
      <img
        src={src}
        srcSet={srcSet}
        sizes="(max-width: 809px) 87vw, 400px"
        alt="Warongkon Fukthongyoo — Portrait"
        loading="eager"
        decoding="async"
        className="h-full w-full object-cover object-top transition-transform duration-700 ease-out"
        style={{
          transform: swirl.active
            ? `scale(1.03) translate(${((swirl.x - 50) * -0.06).toFixed(2)}%, ${((swirl.y - 50) * -0.06).toFixed(2)}%)`
            : "scale(1)",
        }}
      />
    </div>
  );
}

function LaurelLeft() {
  return (
    <svg viewBox="0 0 44 106" className="h-[88px] w-[36px] shrink-0 text-[#598cff] xl:h-[106px] xl:w-[44px]" fill="currentColor" aria-hidden="true">
      <path d="M 31.507 98.736 C 35.04 98.989 38.858 100.245 42.58 101.991 C 42.03 104.238 39.78 105.95 35.912 105.999 C 32.066 106.057 27.578 104.279 24.248 101.429 C 25.403 99.389 27.995 98.492 31.507 98.736 Z M 35.223 93.187 C 36.477 96.164 39.573 98.841 43.321 100.192 C 44.494 98.173 44.087 95.495 42.559 92.764 C 41.013 90.021 38.746 87.722 36.242 85.996 C 34.642 87.65 33.951 90.197 35.223 93.187 Z M 20.135 88.692 C 23.352 89.741 26.511 91.79 29.363 94.257 C 28.196 96.247 25.662 97.363 22.112 96.541 C 18.577 95.734 14.934 93.034 12.598 89.564 C 14.246 87.901 16.935 87.655 20.135 88.692 Z M 25.163 84.302 C 25.489 87.403 27.574 90.628 30.566 92.729 C 32.225 91.088 32.658 88.483 32.058 85.568 C 31.445 82.638 30.005 79.951 28.133 77.738 C 26.171 78.932 24.825 81.185 25.163 84.302 Z M 12.144 76.511 C 14.941 78.275 17.394 80.967 19.387 83.963 C 17.738 85.575 15.06 86.047 11.928 84.437 C 8.808 82.843 6.055 79.415 4.704 75.544 C 6.71 74.351 9.359 74.762 12.145 76.511 Z M 18.095 73.527 C 17.596 76.558 18.715 80.113 20.939 82.796 C 22.95 81.627 24.085 79.264 24.31 76.359 C 24.527 73.436 23.866 70.541 22.638 67.98 C 20.448 68.649 18.586 70.479 18.094 73.527 Z M 7.533 62.939 C 9.807 65.313 11.509 68.487 12.653 71.823 C 10.656 72.967 7.971 72.778 5.362 70.482 C 2.759 68.206 0.945 64.251 0.564 60.194 C 2.794 59.535 5.264 60.581 7.532 62.939 Z M 14.015 61.521 C 12.794 64.309 12.994 67.989 14.441 71.082 C 16.669 70.449 18.367 68.466 19.315 65.741 C 20.258 62.998 20.333 60.061 19.758 57.295 C 17.475 57.404 15.233 58.712 14.015 61.521 Z M 6.301 48.721 C 7.951 51.58 8.853 55.064 9.16 58.555 C 6.951 59.167 4.397 58.33 2.414 55.477 C 0.431 52.643 -0.4 48.374 0.182 44.344 C 2.5 44.254 4.654 45.878 6.301 48.721 Z M 12.926 48.945 C 11.085 51.345 10.412 54.949 11.07 58.279 C 13.381 58.213 15.504 56.722 17.071 54.325 C 18.639 51.911 19.401 49.088 19.491 46.264 C 17.249 45.806 14.768 46.524 12.926 48.944 Z M 8.45 34.605 C 9.372 37.8 9.43 41.412 8.909 44.874 C 6.621 44.923 4.338 43.485 3.082 40.222 C 1.824 36.98 2.021 32.616 3.555 28.826 C 5.828 29.309 7.525 31.428 8.45 34.605 Z M 14.826 36.458 C 12.469 38.343 10.97 41.684 10.828 45.077 C 13.086 45.582 15.497 44.66 17.581 42.719 C 19.669 40.759 21.073 38.199 21.839 35.463 C 19.773 34.463 17.19 34.552 14.826 36.458 Z M 13.978 21.336 C 14.069 24.694 13.237 28.245 11.899 31.496 C 9.667 30.979 7.793 29.013 7.368 25.514 C 6.937 22.033 8.21 17.811 10.683 14.467 C 12.776 15.499 13.88 17.996 13.978 21.336 Z M 19.717 24.72 C 16.946 25.988 14.666 28.89 13.714 32.167 C 15.786 33.217 18.345 32.913 20.841 31.527 C 23.348 30.125 25.348 27.964 26.8 25.468 C 25.046 23.979 22.497 23.434 19.717 24.72 Z M 22.887 9.661 C 22.043 12.986 20.275 16.273 18.132 19.135 C 16.091 18.079 14.764 15.691 15.272 12.149 C 15.769 8.625 18.165 4.784 21.568 2.095 C 23.346 3.622 23.718 6.35 22.887 9.661 Z M 27.597 14.392 C 24.517 14.964 21.502 17.257 19.728 20.24 C 21.479 21.778 24.048 22.108 26.855 21.36 C 29.678 20.598 32.227 18.961 34.376 16.858 C 33.066 14.964 30.692 13.807 27.597 14.393 Z M 32.105 2.744 C 28.479 5.121 26.353 8.481 25.899 11.378 C 28.823 10.995 32.038 9.666 35.271 7.544 C 38.494 5.414 41.217 2.854 42.993 0.21 C 39.914 -0.421 35.718 0.354 32.105 2.744 Z" />
    </svg>
  );
}

function LaurelRight() {
  return (
    <svg viewBox="0 0 44 106" className="h-[88px] w-[36px] shrink-0 text-[#598cff] xl:h-[106px] xl:w-[44px]" fill="currentColor" aria-hidden="true">
      <path d="M 12.493 98.736 C 8.96 98.989 5.142 100.245 1.42 101.991 C 1.97 104.238 4.22 105.95 8.088 105.999 C 11.934 106.057 16.422 104.279 19.752 101.429 C 18.597 99.389 16.005 98.492 12.493 98.736 Z M 8.777 93.187 C 7.523 96.164 4.427 98.841 0.679 100.192 C -0.494 98.173 -0.087 95.495 1.441 92.764 C 2.987 90.021 5.254 87.722 7.758 85.996 C 9.358 87.65 10.049 90.197 8.777 93.187 Z M 23.865 88.692 C 20.648 89.741 17.489 91.79 14.637 94.257 C 15.804 96.247 18.338 97.363 21.888 96.541 C 25.423 95.734 29.066 93.034 31.402 89.564 C 29.754 87.901 27.065 87.655 23.865 88.692 Z M 18.837 84.302 C 18.511 87.403 16.426 90.628 13.434 92.729 C 11.775 91.088 11.342 88.483 11.942 85.568 C 12.555 82.638 13.995 79.951 15.867 77.738 C 17.828 78.932 19.175 81.185 18.837 84.302 Z M 31.856 76.511 C 29.059 78.275 26.606 80.967 24.613 83.963 C 26.262 85.575 28.94 86.047 32.072 84.437 C 35.192 82.843 37.945 79.415 39.296 75.544 C 37.29 74.351 34.641 74.762 31.855 76.511 Z M 25.905 73.527 C 26.404 76.558 25.285 80.113 23.061 82.796 C 21.05 81.627 19.915 79.264 19.69 76.359 C 19.473 73.436 20.134 70.541 21.362 67.98 C 23.552 68.649 25.414 70.479 25.906 73.527 Z M 36.467 62.939 C 34.193 65.313 32.491 68.487 31.347 71.823 C 33.344 72.967 36.029 72.778 38.638 70.482 C 41.241 68.206 43.055 64.251 43.436 60.194 C 41.206 59.535 38.736 60.581 36.468 62.939 Z M 29.985 61.521 C 31.206 64.309 31.006 67.989 29.559 71.082 C 27.331 70.449 25.633 68.466 24.685 65.741 C 23.742 62.998 23.667 60.061 24.242 57.295 C 26.525 57.404 28.767 58.712 29.985 61.521 Z M 37.699 48.721 C 36.049 51.58 35.147 55.064 34.84 58.555 C 37.049 59.167 39.603 58.33 41.586 55.477 C 43.569 52.643 44.4 48.374 43.818 44.344 C 41.5 44.254 39.346 45.878 37.699 48.721 Z M 31.074 48.945 C 32.915 51.345 33.588 54.949 32.93 58.279 C 30.619 58.213 28.496 56.722 26.929 54.325 C 25.361 51.911 24.599 49.088 24.509 46.264 C 26.751 45.806 29.232 46.524 31.074 48.944 Z M 35.55 34.605 C 34.628 37.8 34.57 41.412 35.091 44.874 C 37.379 44.923 39.662 43.485 40.918 40.222 C 42.176 36.98 41.979 32.616 40.445 28.826 C 38.172 29.309 36.475 31.428 35.55 34.605 Z M 29.174 36.458 C 31.531 38.343 33.03 41.684 33.172 45.077 C 30.914 45.582 28.503 44.66 26.419 42.719 C 24.331 40.759 22.927 38.199 22.161 35.463 C 24.227 34.463 26.81 34.552 29.174 36.458 Z M 30.022 21.336 C 29.931 24.694 30.763 28.245 32.101 31.496 C 34.333 30.979 36.207 29.013 36.632 25.514 C 37.063 22.033 35.79 17.811 33.317 14.467 C 31.224 15.499 30.12 17.996 30.022 21.336 Z M 24.283 24.72 C 27.054 25.988 29.334 28.89 30.286 32.167 C 28.214 33.217 25.655 32.913 23.159 31.527 C 20.652 30.125 18.652 27.964 17.2 25.468 C 18.954 23.979 21.503 23.434 24.283 24.72 Z M 21.113 9.661 C 21.957 12.986 23.725 16.273 25.868 19.135 C 27.909 18.079 29.236 15.691 28.728 12.149 C 28.231 8.625 25.835 4.784 22.432 2.095 C 20.654 3.622 20.282 6.35 21.113 9.661 Z M 16.403 14.392 C 19.483 14.964 22.498 17.257 24.272 20.24 C 22.521 21.778 19.952 22.108 17.145 21.36 C 14.322 20.598 11.773 18.961 9.624 16.858 C 10.934 14.964 13.308 13.807 16.403 14.393 Z M 11.895 2.744 C 15.521 5.121 17.647 8.481 18.101 11.378 C 15.177 10.995 11.962 9.666 8.729 7.544 C 5.506 5.414 2.783 2.854 1.007 0.21 C 4.086 -0.421 8.282 0.354 11.895 2.744 Z" />
    </svg>
  );
}

function CheckSvg() {
  return (
    <svg viewBox="0 0 12 8" className="h-[8px] w-[12px]" fill="none" aria-hidden="true">
      <path
        d="M 1.909 4 L 4.636 6.667 L 10.091 1.333"
        stroke="#ffffff"
        strokeWidth="1.82"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function BentoInteractive({
  portraitSrc,
  portraitSrcSet,
  designProcessSteps,
}: BentoInteractiveProps) {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const processRef = useRef<HTMLElement | null>(null);
  const processVisible = useInView(processRef, { amount: 0.3 });

  useEffect(() => {
    if (!processVisible || designProcessSteps.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => {
      setActiveStepIdx((prev) => (prev + 1) % designProcessSteps.length);
    }, activeStepIdx === designProcessSteps.length - 1 ? 1500 : 700);
    return () => window.clearTimeout(timer);
  }, [activeStepIdx, processVisible, designProcessSteps.length]);

  const progressPct =
    designProcessSteps.length > 1
      ? (activeStepIdx / (designProcessSteps.length - 1)) * 100
      : 0;

  return (
    <section
      aria-label="Design craft, experience, and workflow"
      className="w-full border-b border-[#c6c6c6]"
      style={{
        background:
          "linear-gradient(rgb(250, 249, 245) 19%, rgb(255, 219, 202) 53.3133%, rgb(250, 249, 245) 85%)",
      }}
    >
      <div className="mx-auto max-w-[1440px] border-x border-[#c6c6c6] px-6 py-16 min-[810px]:px-8 min-[1200px]:px-16 min-[1200px]:py-24">
        {/* Exact Framer .framer-vXr3k 6-col x 4-row Bento Grid (max-w-1200, lg:h-793) */}
        <div className="mx-auto max-w-[1200px] border border-[#c6c6c6] bg-[#faf9f5]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:h-[793px] lg:grid-cols-6 lg:grid-rows-4">
            {/* 1. Portrait Cell (lg: col-span-2 row-span-3) */}
            <article className="relative h-[380px] overflow-hidden border-b border-[#c6c6c6] bg-white sm:col-span-2 min-[810px]:h-[460px] lg:col-span-2 lg:row-span-3 lg:h-auto lg:min-h-0 lg:border-r">
              <PortraitSwirlCard src={portraitSrc} srcSet={portraitSrcSet} />
            </article>

            {/* 2. Design Thinking & Craft (lg: col-span-2 row-span-1) */}
            <article className="flex flex-col justify-between overflow-hidden border-b border-[#c6c6c6] bg-[#faf9f5] p-5 xl:p-6 sm:border-r lg:col-span-2">
              <h3 className="font-serif text-[19px] xl:text-[20px] font-medium leading-[1.3] tracking-[-0.02em] text-[#1a1c1c]">
                Design Thinking &amp; Craft
              </h3>

              {/* Exact Framer 7 illustrated SVG principles ticker (55x55 unboxed icons, 10px uppercase labels) */}
              <div
                className="marquee-wrapper mt-4 w-full overflow-hidden"
                style={{
                  WebkitMaskImage:
                    "linear-gradient(90deg, transparent 0%, #000 10%, #000 90%, transparent 100%)",
                  maskImage:
                    "linear-gradient(90deg, transparent 0%, #000 10%, #000 90%, transparent 100%)",
                }}
              >
                <div className="animate-marquee flex items-center">
                  {[0, 1].map((copy) => (
                    <div
                      key={copy}
                      className="flex shrink-0 items-center gap-7 pr-7"
                      aria-hidden={copy === 1 ? "true" : undefined}
                    >
                      {FRAMER_PRINCIPLES.map((item) => (
                        <div
                          key={`${copy}-${item.id}`}
                          className="flex shrink-0 flex-col items-center gap-2"
                        >
                          <svg
                            viewBox="0 0 150 150"
                            className="h-[55px] w-[55px] shrink-0"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-hidden="true"
                            dangerouslySetInnerHTML={{ __html: item.svgInner }}
                          />
                          <span className="font-sans text-[10px] font-semibold uppercase tracking-[2px] text-[#5d5f5f] whitespace-nowrap">
                            {item.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </article>

            {/* 3. Craftmanship Draggable Offset Card on Peach Cell (lg: col-span-2 row-span-1) */}
            <article className="relative z-20 min-h-[196px] overflow-visible border-b border-[#c6c6c6] bg-[#ffd4bf] lg:col-span-2 lg:min-h-0">
              <motion.div
                drag
                dragSnapToOrigin
                dragElastic={0.18}
                initial={{ x: 10, y: -10 }}
                whileHover={{ x: 16, y: -16 }}
                whileTap={{ scale: 0.99 }}
                transition={{ type: "spring", stiffness: 280, damping: 24 }}
                className="relative flex h-full w-full cursor-grab flex-col justify-between overflow-hidden border border-[#c6c6c6] bg-[#faf9f5] p-5 xl:p-6 active:cursor-grabbing"
              >
                {/* Exact Framer 4 top pastel radial glows */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-8 -top-10 h-36 w-36 rounded-full"
                  style={{
                    background:
                      "radial-gradient(50% 50% at 50% 50%, rgb(218, 226, 255) 0%, rgba(255,255,255,0) 100%)",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/3 -top-12 h-36 w-36 rounded-full"
                  style={{
                    background:
                      "radial-gradient(50% 50% at 50% 50%, rgb(255, 218, 213) 0%, rgba(255,255,255,0) 100%)",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-6 -top-10 h-32 w-32 rounded-full"
                  style={{
                    background:
                      "radial-gradient(50% 50% at 50% 50%, rgb(255, 239, 208) 0%, rgba(255,255,255,0) 100%)",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-8 h-36 w-36 rounded-full"
                  style={{
                    background:
                      "radial-gradient(50% 50% at 50% 50%, rgb(242, 239, 255) 0%, rgba(255,255,255,0) 100%)",
                  }}
                />

                <div className="relative z-10 flex items-start justify-between gap-3">
                  <h3 className="font-serif text-[22px] xl:text-[24px] font-medium leading-[1.25] tracking-[-0.02em] text-[#1a1c1c]">
                    Craftmanship
                  </h3>
                  <motion.div
                    animate={{ x: [0, 5, -3, 0], y: [0, -4, 3, 0] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                    className="shrink-0 pt-0.5"
                  >
                    <FramerCursor fill="#fff" stroke="#000" size={24} />
                  </motion.div>
                </div>

                <p className="relative z-10 mt-3 text-[14px] xl:text-[15px] leading-[1.55] text-[#5d5f5f]">
                  I don&rsquo;t design to impress. I design to express, solve, and simplify.
                </p>
              </motion.div>
            </article>

            {/* 4. EXPERIENCE Stat Card (lg: col-span-2 row-span-2) */}
            <article className="relative flex flex-col justify-between overflow-hidden border-b border-[#c6c6c6] bg-[#faf9f5] p-5 xl:p-6 sm:border-r lg:col-span-2 lg:row-span-2">
              {/* Exact Framer corner radial glow (.framer-1ih8oxd) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-[191px] -top-[150px] h-[364px] w-[364px] rounded-full"
                style={{
                  background:
                    "radial-gradient(50% 50% at 50% 50%, rgb(239, 238, 230) 0%, rgb(250, 249, 245) 100%)",
                }}
              />

              <div className="relative z-10 flex h-full flex-col justify-between gap-6">
                <div className="flex flex-col items-start gap-6 xl:gap-8">
                  <h3 className="font-sans text-[12px] font-semibold uppercase tracking-[2px] text-[#5d5f5f]">
                    EXPERIENCE
                  </h3>

                  {/* Stat Card with exact Award symbol left/right */}
                  <div className="flex items-center justify-center self-center">
                    <LaurelLeft />
                    <div className="flex min-w-[92px] xl:min-w-[108px] flex-col items-center justify-center px-2 py-2 text-center">
                      <div
                        className="text-[36px] xl:text-[44px] font-bold leading-none tracking-[-0.04em] text-[#1a1c1c]"
                        style={{ fontFamily: '"Space Grotesk", sans-serif' }}
                      >
                        <AnimatedCount target={5} suffix="+" suffixColor="#ea6c11" />
                      </div>
                      <span className="mt-1.5 font-serif text-[18px] xl:text-[20px] font-medium leading-[1.2] text-black">
                        Years
                      </span>
                    </div>
                    <LaurelRight />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <h4 className="font-serif text-[21px] xl:text-[24px] font-medium leading-[1.25] tracking-[-0.02em] text-[#1a1c1c]">
                    Crafting Digital Products
                  </h4>
                  <p className="text-[14px] xl:text-[15px] leading-[1.55] text-[#5d5f5f]">
                    Designing user-centered web and mobile experiences across SaaS and consumer platforms.
                  </p>
                </div>
              </div>
            </article>

            {/* 5. COLLABORATION Multiplayer Cursors Card (lg: col-span-2 row-span-1) */}
            <article className="relative flex min-h-[196px] flex-col justify-start gap-2.5 overflow-hidden border-b border-[#c6c6c6] bg-[#faf9f5] p-5 pb-16 lg:col-span-2 lg:min-h-0 lg:pb-5">
              <h3 className="relative z-10 font-sans text-[12px] font-semibold uppercase tracking-[2px] text-[#5d5f5f]">
                COLLABORATION
              </h3>

              <div className="relative z-10 flex flex-col gap-1">
                <h4 className="font-serif text-[20px] xl:text-[22px] font-medium leading-[1.25] tracking-[-0.02em] text-[#1a1c1c]">
                  Cross-functional Workflow
                </h4>
                <p className="text-[14px] xl:text-[15px] leading-[1.5] text-[#5d5f5f]">
                  Working closely with product and engineering teams.
                </p>
              </div>

              {/* Exact Framer multiplayer cursors anchored by 19x19 cursor tip */}
              <motion.div
                animate={{ x: [0, 62], y: [0, 26] }}
                transition={{ duration: 2.2, repeat: Infinity, repeatType: "mirror", ease: [0.45, 0.05, 0.55, 0.95] }}
                className="pointer-events-none absolute top-[94px] left-[84px] z-20"
                aria-hidden="true"
              >
                <FramerCursor fill="rgb(168, 38, 143)" name="Ming" align="right" size={19} />
              </motion.div>

              <motion.div
                animate={{ x: [0, -24], y: [0, 66] }}
                transition={{ duration: 1.9, repeat: Infinity, repeatType: "mirror", ease: [0.45, 0.05, 0.55, 0.95] }}
                className="pointer-events-none absolute top-[34px] right-[76px] z-20"
                aria-hidden="true"
              >
                <FramerCursor fill="rgb(0, 122, 40)" name="Jane" align="left" size={19} />
              </motion.div>
            </article>

            {/* 6. Projects Shipped Green Gradient Stat Card (lg: col-span-2 row-span-1) */}
            <article
              className="flex items-center justify-between gap-3 xl:gap-4 border-b border-[#c6c6c6] p-5 lg:col-span-2"
              style={{
                background: "linear-gradient(294deg, rgb(238, 255, 235) 0%, #faf9f5 100%)",
              }}
            >
              <div className="flex flex-1 flex-col gap-1.5">
                <h3 className="font-serif text-[20px] xl:text-[24px] font-medium leading-[1.25] tracking-[-0.02em] text-[#00530d]">
                  Projects Shipped
                </h3>
                <p className="text-[14px] xl:text-[15px] leading-[1.5] text-[#454747]">
                  Delivered across startups &amp; growing teams.
                </p>
              </div>
              <div
                className="shrink-0 text-[38px] xl:text-[48px] font-bold leading-none tracking-[-0.04em] text-[#00530d]"
                style={{ fontFamily: '"Space Grotesk", sans-serif' }}
              >
                <AnimatedCount target={20} suffix="+" suffixColor="rgb(0, 168, 37)" />
              </div>
            </article>

            {/* 7. Languages Progress Bars Card (lg: col-span-2 row-span-1) */}
            <article className="relative flex flex-col justify-center gap-5 overflow-hidden border-b border-[#c6c6c6] bg-[#faf9f5] p-5 sm:border-r lg:col-span-2 lg:border-b-0">
              {/* Exact Framer decorative language SVG at right: -8px, top: -5px */}
              <svg
                viewBox="0 0 150 150"
                className="pointer-events-none absolute -right-2 -top-1.5 h-[87px] w-[87px]"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                dangerouslySetInnerHTML={{ __html: FRAMER_LANG_SVG_INNER }}
              />

              <h3 className="relative z-10 font-sans text-[12px] font-semibold uppercase tracking-[2px] text-[#5d5f5f]">
                LANGUAGES
              </h3>

              <ul className="relative z-10 m-0 grid list-none grid-cols-1 gap-3.5 p-0">
                <li className="flex flex-col gap-2">
                  <p className="font-sans text-[10px] font-semibold uppercase tracking-[2px] text-[#5d5f5f]">
                    THAILAND
                  </p>
                  <div className="h-[8px] w-full overflow-hidden rounded-[15px] bg-[#e2e2e2]">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: "100%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, ease: "easeOut" }}
                      className="h-full rounded-[15px] bg-[#909191]"
                    />
                  </div>
                </li>
                <li className="flex flex-col gap-2">
                  <p className="font-sans text-[10px] font-semibold uppercase tracking-[2px] text-[#5d5f5f]">
                    ENGLISH
                  </p>
                  <div className="h-[8px] w-full overflow-hidden rounded-[15px] bg-[#e2e2e2]">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: "80%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.0, delay: 0.12, ease: "easeOut" }}
                      className="h-full rounded-[15px] bg-[#909191]"
                    />
                  </div>
                </li>
              </ul>
            </article>

            {/* 8. MY DESIGN PROCESS 5-Step Connected Progress Track (lg: col-span-4 row-span-1) */}
            <article ref={processRef} className="flex flex-col justify-between gap-6 bg-[#faf9f5] p-6 xl:p-8 sm:col-span-2 lg:col-span-4">
              <h3 className="font-sans text-[12px] font-semibold uppercase tracking-[2px] text-[#5d5f5f]">
                MY DESIGN PROCESS
              </h3>

              {/* Exact Framer 5-Step Progress Track */}
              <div className="relative my-auto px-2">
                <div className="pointer-events-none absolute left-[10%] right-[10%] top-[12px] hidden h-[2px] bg-[#e2e2e2] sm:block">
                  <motion.div
                    className="h-full bg-[#00a825]"
                    animate={{ width: `${progressPct}%` }}
                    transition={{ type: "spring", stiffness: 260, damping: 28 }}
                  />
                </div>

                <div className="relative z-10 grid grid-cols-2 gap-4 sm:grid-cols-5 sm:gap-2">
                  {designProcessSteps.map((item, idx) => {
                    const isCompleted = idx <= activeStepIdx;
                    const isCurrent = idx === activeStepIdx;
                    return (
                      <div key={item.step} className="group flex flex-col items-center gap-3 text-center">
                        <span
                          className={`flex h-[24px] w-[24px] items-center justify-center rounded-full border transition-all duration-300 ${
                            isCurrent
                              ? "border-[#00a825] bg-[#00a825] shadow-[0_0_0_5px_#b8ffb5]"
                              : isCompleted
                                ? "border-[#00a825] bg-[#00a825]"
                                : "border-[#c6c6c6] bg-[#faf9f5] group-hover:border-[#1a1c1c]"
                          }`}
                        >
                          {isCompleted ? (
                            <CheckSvg />
                          ) : (
                            <span className="h-1.5 w-1.5 rounded-full bg-[#c6c6c6]" />
                          )}
                        </span>
                        <span
                          className={`font-sans text-[14px] font-medium transition-colors ${
                            isCurrent ? "text-[#1a1c1c]" : "text-[#5d5f5f] group-hover:text-[#1a1c1c]"
                          }`}
                        >
                          {item.step}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
