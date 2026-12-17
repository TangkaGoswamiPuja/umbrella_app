// Weather object theke bhashar (en/bn) label ar description bar kore.
export function weatherLabel(weather, t) {
  return t(`cond.${weather?.condition}`);
}

export function weatherDescription(weather, t) {
  const text = t(`wmo.${weather?.code}`);
  return text.startsWith("wmo.") ? weather?.description : text;
}
