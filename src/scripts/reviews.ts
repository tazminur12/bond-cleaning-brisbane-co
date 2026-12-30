/* Reviews page: before/after wipe on the job photos. Progressive enhancement only. */
import { all, setupWipe } from './motion';

all('.section--proof .photo__media').forEach((m) => setupWipe(m, 0.5));
