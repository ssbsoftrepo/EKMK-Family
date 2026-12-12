import React, { useRef, useState } from 'react';
import { familyApi } from '../../api/familyApi';
import { useToast } from '../../context/ToastContext';
import { btnPrimary, btnSecondary, card } from './ui';

/** The big photo on the family website's home page (a family group photo works best). */
export const HomePhoto: React.FC<{ url: string; onChange: (url: string) => Promise<void> | void }> = ({ url, onChange }) => {
  const toast = useToast();
  const input = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  const upload = async (file?: File) => {
    if (!file) return;
    setUploading(true);
    try {
      const res = await familyApi.uploadPhoto(file);
      await onChange(res.url);
      toast.success('Photo added', 'It is now on the home page');
    } catch (e) {
      toast.error('Could not upload the photo', e instanceof Error ? e.message : undefined);
    } finally {
      setUploading(false);
      if (input.current) input.current.value = '';
    }
  };

  const remove = async () => {
    setUploading(true);
    try {
      await onChange('');
      toast.success('Photo removed');
    } catch (e) {
      toast.error('Could not remove photo', e instanceof Error ? e.message : undefined);
    } finally {
      setUploading(false);
    }
  };

  return (
    <section className={`${card} flex flex-wrap gap-5 items-center`}>
      <div className="flex-[1_1_260px] max-w-[360px] bg-white p-2 rounded-[10px] shadow-[0_8px_20px_rgb(var(--c-leaf)/0.16)] -rotate-1">
        <div className="aspect-[16/10] rounded-md bg-album-peach overflow-hidden flex items-center justify-center">
          {url ? (
            <span className="protected-photo block w-full h-full">
              <img src={url} alt="Home page photo" draggable={false} className="w-full h-full object-cover" />
            </span>
          ) : (
            <span className="font-hand text-xl text-album-leaf">no photo yet</span>
          )}
        </div>
      </div>
      <div className="flex-[1_1_280px] min-w-0 flex flex-col gap-2.5">
        <h2 className="font-album text-[1.5rem] font-extrabold m-0" style={{ letterSpacing: 0 }}>Header Logo &amp; Favicon photo</h2>
        <p className="m-0 text-[17px]">Shown as the round logo in the website header and browser tab favicon. Visitors can click the header logo to view this photo in full resolution.</p>
        <input ref={input} type="file" accept="image/*" className="hidden" onChange={(e) => upload(e.target.files?.[0])} />
        <div className="flex flex-wrap gap-2.5">
          <button type="button" className={btnPrimary} disabled={uploading} onClick={() => input.current?.click()}>
            {uploading ? 'Uploading…' : url ? 'Change photo' : 'Upload a photo'}
          </button>
          {url && <button type="button" className={btnSecondary} disabled={uploading} onClick={remove}>Remove</button>}
        </div>
      </div>
    </section>
  );
};
