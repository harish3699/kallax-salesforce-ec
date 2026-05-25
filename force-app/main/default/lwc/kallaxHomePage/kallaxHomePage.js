import { LightningElement, track } from 'lwc';

export default class KallaxHomePage extends LightningElement {
    @track faqItems = [
        { id: '1', q: 'What tools do I need to assemble KALLAX?', a: 'A Phillips screwdriver, a hammer, and the Allen key included in the box. No power tools required. Assembly takes 1–2 hours.', isOpen: false },
        { id: '2', q: 'Does KALLAX need to be fixed to the wall?', a: 'Yes — all large KALLAX units must be wall-anchored using the included bracket. This prevents tipping and is required for safety, especially in homes with children.', isOpen: false },
        { id: '3', q: 'How much weight can each compartment hold?', a: 'Each compartment holds up to 13 kg. The top surface holds up to 25 kg. Do not exceed these limits.', isOpen: false },
        { id: '4', q: 'Which inserts are compatible with KALLAX?', a: 'DRONA fabric boxes, KALLAX insert with door, KALLAX insert with 2 drawers, KALLAX insert with shelf, and TJENA box. Compartment interior is 33×33 cm.', isOpen: false },
        { id: '5', q: 'Can KALLAX be mounted horizontally?', a: 'Yes — KALLAX works as a low sideboard or TV unit when placed horizontally. Wall fixing still applies in horizontal orientation.', isOpen: false },
    ];

    @track productTags = [
        { id: 'k22', label: 'KALLAX 2×2', isActive: true },
        { id: 'k44', label: 'KALLAX 4×4', isActive: false },
        { id: 'k14', label: 'KALLAX 1×4', isActive: false },
        { id: 'k55', label: 'KALLAX 5×5', isActive: false },
        { id: 'kdoors', label: 'KALLAX with doors', isActive: false },
        { id: 'kinserts', label: 'KALLAX inserts', isActive: false },
    ];

    get faqItemsComputed() {
        return this.faqItems.map(item => ({
            ...item,
            itemClass: item.isOpen ? 'faq-item open' : 'faq-item'
        }));
    }

    get productTagsComputed() {
        return this.productTags.map(tag => ({
            ...tag,
            tagClass: tag.isActive ? 'product-tag active' : 'product-tag'
        }));
    }

    toggleFaq(event) {
        const id = event.currentTarget.dataset.id;
        this.faqItems = this.faqItems.map(item => ({
            ...item,
            isOpen: item.id === id ? !item.isOpen : item.isOpen
        }));
    }

    selectTag(event) {
        const id = event.currentTarget.dataset.id;
        this.productTags = this.productTags.map(tag => ({
            ...tag,
            isActive: tag.id === id
        }));
    }
}
