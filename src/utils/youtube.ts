export const getYoutubeVideoId = (url?: string): string | null => {
  if (!url) return null;

  try {
    const { hostname, pathname, searchParams } = new URL(url);
    const host = hostname.replace(/^(?:www\.|m\.)/, '');
    const [, section, videoId] = pathname.split('/');
    let id: string | null = null;

    if (host === 'youtu.be') {
      id = section;
    } else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      if (section === 'watch') id = searchParams.get('v');
      if (section === 'embed' || section === 'shorts' || section === 'live') id = videoId;
    }

    return id && /^[\w-]{11}$/.test(id) ? id : null;
  } catch {
    return null;
  }
};
