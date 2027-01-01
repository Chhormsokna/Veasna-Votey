import { Reveal, SectionHeading, SmartImage } from './Decorations';
import { weddingData } from '../data/weddingData';

export default function WeddingGift({ lang }) {
  const isKm = lang === 'km';

  return (
    <section className="section gift-section" id="gift">
      <div className="container gift-inner">
        <Reveal>
          <SectionHeading
            eyebrow={isKm ? 'ចំណងដៃអាពាហ៍ពិពាហ៍' : 'WEDDING GIFT'}
            title={isKm ? 'សូមថ្លែងអំណរគុណ' : 'Send Your Blessing'}
            subtitle={
              isKm
                ? 'វត្តមានរបស់លោកអ្នកគឺជាអំណោយដ៏មានតម្លៃបំផុត ប៉ុន្តែប្រសិនបើលោកអ្នកមានបំណងចូលរួមចំណងដៃ សូមស្កេន ABA KHQR ខាងក្រោម។'
                : 'Your presence is the greatest gift of all. Should you wish to send a wedding blessing, you may scan the ABA KHQR below.'
            }
            lang={lang}
          />
        </Reveal>

        <Reveal delay={120}>
          <div className="gift-qr-card">
            <div className="gift-qr-card__frame">
              <SmartImage
                src={weddingData.giftQrImage}
                alt="ABA KHQR Wedding Gift — SOMAVATEY MAO"
                className="gift-qr-card__image"
                loading="lazy"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
