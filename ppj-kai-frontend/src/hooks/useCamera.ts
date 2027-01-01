'use client';
import { useCallback,useEffect,useRef,useState } from 'react';
import { CameraSession } from '../lib/cameraSession';
import { showToast } from '../lib/toast';
import { photoDataUrl } from '../lib/photo';

export function useCamera(facingMode: 'user' | 'environment', onCapture: (image: string) => void) {
  const [active, setActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const session = useRef(new CameraSession());
  const stop = useCallback(() => { session.current.stop(); setActive(false); }, []);
  const open = async () => {
    try {
      const stream = await session.current.open(() => navigator.mediaDevices.getUserMedia({ video: { facingMode } }));
      if (stream) setActive(true);
    } catch { showToast('Tidak dapat mengakses kamera.', 'error'); }
  };
  useEffect(() => {
    if (!active || !videoRef.current || !session.current.stream) return;
    const video = videoRef.current;
    video.srcObject = session.current.stream;
    void video.play().catch(() => {});
    return () => { video.srcObject = null; };
  }, [active]);
  useEffect(() => { const current = session.current; return () => current.stop(); }, []);
  const capture = () => {
    const video = videoRef.current;
    if (!video?.videoWidth || !video.videoHeight) return;
    onCapture(photoDataUrl(video, video.videoWidth, video.videoHeight));
    stop();
  };
  return { active, videoRef, open, stop, capture };
}
