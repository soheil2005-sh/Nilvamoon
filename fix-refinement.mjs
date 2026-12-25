import { readFileSync, writeFileSync, execSync } from 'node:fs';
import { execSync as ex } from 'node:child_process';
function read(p){return readFileSync(p,'utf8')}
function write(p,t){writeFileSync(p,t,'utf8')}
function must(cond,msg){if(!cond) throw new Error(msg)}

// ---------- 1. tests landing page ----------
let head = ex('git show HEAD:src/app/psychology/tests/page.tsx',{encoding:'utf8'});
const criteriaMatch = head.match(/const CRITERIA = \[[\s\S]*?\n\];/);
must(criteriaMatch,'CRITERIA block not found in HEAD');
let criteria = criteriaMatch[0];
// add images to each criterion object
criteria = criteria.replace(/description:\n\s*("[^"]*"),\n\s*\},/g,
 (m,desc,i)=>{
   const imgs=[
     '"/images/psychology/tests/tests-overview-source.webp"',
     '"/images/psychology/tests/tests-overview-scoring.webp"',
     '"/images/psychology/tests/tests-overview-interpretation.webp"',
   ];
   const alts=[
     '"تصویر منبع و مشخصات پرسش‌نامه‌ی آزمون روان‌شناسی"',
     '"تصویر نمره‌گذاری و جمع‌بندی پاسخ‌های پرسش‌نامه"',
     '"تصویر تفسیر محتاطانه‌ی نتیجه‌ی آزمون روان‌شناسی"',
   ];
   const n = criteria._n = (criteria._n||0);
   criteria._n++;
   return `description:\n      ${desc},\n    image: ${imgs[n]},\n    imageAlt: ${alts[n]},\n  },`;
 });
let page = read('src/app/psychology/tests/page.tsx');
// replace broken CRITERIA block with HEAD block (with images added)
page = page.replace(/const CRITERIA = \[[\s\S]*?\n\];/, criteria.split('\n').slice(0,-1).join('\n')+'\n];');
// fix corrupted strings
page = page.replace(/آزمون‌های روان‌شماست/g,'آزمون‌های روان‌شناسی');
page = page.replace(/معیار распростран/g,'معیار انتشار');
page = page.replace(/نتیجه‌ای_displayed نمی‌شود/g,'نتیجه‌ای نمایش داده نمی‌شود');
page = page.replace(/description="آزمون‌های این بخش فقط با پرسشنامه‌ی معتبر/g,'description="آزمون‌های این بخش فقط با پرسش‌نامه‌ی معتبر');
// import SectionHeading if missing
if(!page.includes('SectionHeading')) page = page.replace('  SectionNote,','  SectionHeading,\n  SectionNote,');
// title/meta/image mapping: replace the whole article card map body if it references nonexistent fields
page = page.replace(/title=\{test\.cardTitle \?\? test\.title\}/,'title={test.title}');
page = page.replace(/categoryTitle=\{test\.instrumentLabel \?\? "آزمون روان‌شناسی"\}/,'categoryTitle="آزمون روان‌شناسی"');
page = page.replace(/image=\{test\.cardImage\}/,'image={`/images/psychology/tests/${test.slug}-card.webp`}');
page = page.replace(/imageAlt=\{test\.cardImageAlt \?\? test\.title\}/,'imageAlt={test.title}');
page = page.replace(/meta=\{`[^`]*سؤال[^`]*`\}/,'meta={`${faNumber(test.questions.length)} سؤال`}');
// remove meta/timeLabel if PsychologyArticleCard does not support them -> replaced below by adding props there
write('src/app/psychology/tests/page.tsx', page);
console.log('tests page fixed');
console.log(page.slice(page.indexOf('const CRITERIA'), page.indexOf('const CRITERIA')+900));
