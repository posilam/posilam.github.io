// Keep short Russian function words with the following word, preserving authored line breaks.
export function russianText(text: string) {
  return text.replace(/(?<![\p{L}\p{N}])(?:в|во|к|ко|с|со|у|о|об|от|до|за|на|по|из|над|под|при|без|для|а|и|но|не|ни|ли|же|бы) +(?=[\p{L}\p{N}«„])/giu, word => word.trimEnd() + "\u00a0");
}
