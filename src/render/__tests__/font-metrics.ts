import {FontMetrics} from '../font-metrics';

describe('font-metrics', () => {
    afterEach(() => {
        jest.restoreAllMocks();
    });

    it('should force the probe image inline so host `img {display: block}` resets do not skew metrics', () => {
        const probes: HTMLImageElement[] = [];
        const createElement = document.createElement.bind(document);
        jest.spyOn(document, 'createElement').mockImplementation((tagName: string) => {
            const element = createElement(tagName);
            if (element instanceof HTMLImageElement) {
                probes.push(element);
            }
            return element;
        });

        new FontMetrics(document).getMetrics('Arial', '16px');

        expect(probes).toHaveLength(1);
        expect(probes[0].style.getPropertyValue('display')).toBe('inline');
        expect(probes[0].style.getPropertyPriority('display')).toBe('important');
    });
});
