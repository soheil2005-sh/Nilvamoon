// مدل دادهٔ فال حافظ.
// متن شعر (poem-texts.ts) از معنی و تعبیر (commentaries*.ts) جدا نگه داشته شده
// و در index.ts به یک ساختار واحد تبدیل می‌شود.

export type HafezInterpretation = {
  /** پیام اصلی غزل */
  message: string;
  /** ارتباط احتمالی شعر با نیت و پرسش کاربر */
  intention: string;
  /** مفهوم عاطفی و احساسی غزل */
  emotion: string;
  /** جمع‌بندی کاربردی و قابل‌فهم */
  guidance: string;
};

export type HafezCommentary = {
  /** شمارهٔ غزل؛ کلید اتصال به متن شعر */
  number: number;
  /** معنی غزل به زبان ساده */
  meaning: string;
  interpretation: HafezInterpretation;
};

export type HafezGhazal = {
  id: string;
  /** شمارهٔ غزل در نسخهٔ گنجور */
  number: number;
  /** مصراع نخست غزل، برای عنوان نتیجه */
  opening: string;
  /** متن کامل غزل؛ هر بیت دو مصراع */
  couplets: readonly (readonly [string, string])[];
  meaning: string;
  interpretation: HafezInterpretation;
  /** تصویر تأییدشدهٔ همین غزل؛ تا زمانی که تصویری موجود نیست تعریف نمی‌شود */
  imageUrl?: string;
  source: {
    label: string;
    url: string;
  };
};
