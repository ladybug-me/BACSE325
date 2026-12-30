import { wallpapers } from "@/components/Data";
import { delay } from "@/components/Utilities";
import "@/utils/Path"

let idx = 0;
let currentWallpaper = wallpapers.at(idx)?.name;
let currentWallpaperPath = wallsdir+currentWallpaper+wallpapers.at(idx)?.ext;

export function getWallpaper() {
    return currentWallpaper;
}

export function getWallpaperPath() {
    return currentWallpaperPath;
}

export function setWallpaper(idx : number) {
    currentWallpaper = wallpapers.at(idx)?.name; 
}

while (true) {
    delay(5000);
    setWallpaper(++idx);
}