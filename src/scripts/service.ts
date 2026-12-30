/* Service pages: before/after wipe on the job photos. Progressive enhancement only. */
import { all, setupWipe } from './motion';

all('.service-problem__media .photo__media, .section--area-photos .photo__media').forEach((m) => setupWipe(m, 0.5));
