/**
 * Copyright 2023-present DreamNum Co., Ltd.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import type { Observable } from 'rxjs';
import { BehaviorSubject } from 'rxjs';
import { createIdentifier } from '../../common/di';

export const IReadonlyModeService = createIdentifier<IReadonlyModeService>('univer.readonly-mode-service');

export interface IReadonlyModeService {
    /**
     * Observable that emits whenever the readonly state changes.
     */
    readonly$: Observable<boolean>;

    /**
     * Current readonly state. When true, all editing is blocked across
     * Sheets, Docs, and Slides.
     */
    readonly: boolean;

    /**
     * Set the global readonly mode.
     * @param value - true to enable readonly (view-only), false to allow editing.
     */
    setReadonly(value: boolean): void;
}

export class ReadonlyModeService implements IReadonlyModeService {
    private readonly _readonly$ = new BehaviorSubject<boolean>(false);

    readonly readonly$ = this._readonly$.asObservable();

    get readonly(): boolean {
        return this._readonly$.getValue();
    }

    setReadonly(value: boolean): void {
        if (this._readonly$.getValue() !== value) {
            this._readonly$.next(value);
        }
    }

    dispose(): void {
        this._readonly$.complete();
    }
}
