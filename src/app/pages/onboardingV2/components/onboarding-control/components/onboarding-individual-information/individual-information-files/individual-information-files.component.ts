import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  InputSignal,
  Signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, FormGroup } from '@angular/forms';
import { AsyncValidation } from '@core/modules/form/classes/AsyncValidation';
import { BaseControlContainerComponent } from '@core/modules/form/classes/BaseControlContainerComponent';
import { ControlContainerProvider } from '@core/modules/form/providers/control-container.provider';
import { FormValidator } from '@noda-lib/assets/form';
import { getDataFromDB } from '@noda-lib/utils/db';
import { Bind } from '@noda-lib/utils/decorators';
import { isEqualJSON, titlecase } from '@noda-lib/utils/handlers';
import { OnboardingV2DB } from '@page/onboardingV2/db';
import { TControlAsyncValidationProperties, TDocumentConditions } from '@page/onboardingV2/types';
import {
  TIndividualDocuments,
  TIndividualDocumentsFlags,
  TRequestedDocuments,
} from '@store/modules/onboardingV2/types';
import { distinctUntilChanged, filter, map, pairwise, tap } from 'rxjs';

import { IndividualInformationFilesImports } from './imports';

@Component({
  selector: 'ng-individual-information-files',
  templateUrl: './individual-information-files.component.html',
  styleUrls: ['./individual-information-files.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: IndividualInformationFilesImports,
  viewProviders: [ControlContainerProvider],
})
export class IndividualInformationFilesComponent extends BaseControlContainerComponent {
  private fb: FormBuilder = inject(FormBuilder);

  protected requestedDocumentsList: InputSignal<TRequestedDocuments[]> = input.required();
  protected documents: InputSignal<TIndividualDocuments> = input.required();
  protected asyncValidation: InputSignal<AsyncValidation<TControlAsyncValidationProperties>> =
    input.required();

  protected documentConditions: TDocumentConditions = getDataFromDB(OnboardingV2DB, [
    'documentConditions',
  ]);

  protected acceptedFormats: Signal<string> = computed(() =>
    this.documents() ? '' : 'image/*,application.pdf',
  );

  @Bind()
  protected shouldShowDocument(docTypes: TRequestedDocuments[]): boolean {
    return docTypes.some(document => this.requestedDocumentsList().includes(document));
  }

  protected init(): void {
    this.formGroupInit();
    this.fileChangesListener();
    if (this.documents()) {
      this.parentFormGroup.controls.documents.patchValue(this.documents());
    }
  }

  private formGroupInit(): void {
    this.addControl(
      this.controlKey(),
      this.fb.group({
        directorOrAuthSignProofOfIdentity: [
          null,
          [
            FormValidator.errorByValue(
              this.asyncValidation().getErrorsSignal('documents.directorOrAuthSignProofOfIdentity'),
            ),
          ],
        ],
        isDirectorOrAuthSignProofOfIdentityRemoved: [null],
        directorOrAuthSignProofOfResidence: [
          null,
          [
            FormValidator.errorByValue(
              this.asyncValidation().getErrorsSignal(
                'documents.directorOrAuthSignProofOfResidence',
              ),
            ),
          ],
        ],
        isDirectorOrAuthSignProofOfResidenceRemoved: [null],
        uboProofOfIdentity: [
          null,
          [
            FormValidator.errorByValue(
              this.asyncValidation().getErrorsSignal('documents.uboProofOfIdentity'),
            ),
          ],
        ],
        isUboProofOfIdentityRemoved: [null],
        uboProofOfResidence: [
          null,
          [
            FormValidator.errorByValue(
              this.asyncValidation().getErrorsSignal('documents.uboProofOfResidence'),
            ),
          ],
        ],
        isUboProofOfResidenceRemoved: [null],
        uboSourceOfWealth: [
          null,
          [
            FormValidator.errorByValue(
              this.asyncValidation().getErrorsSignal('documents.uboSourceOfWealth'),
            ),
          ],
        ],
        isUboSourceOfWealthRemoved: [null],
      }),
    );
  }

  private fileChangesListener(): void {
    const documentsFormGroup: FormGroup = this.parentFormGroup.controls.documents as FormGroup;

    documentsFormGroup.valueChanges
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        filter(Boolean),
        map((documents: TIndividualDocuments) => {
          return {
            directorOrAuthSignProofOfIdentity: documents.directorOrAuthSignProofOfIdentity,
            directorOrAuthSignProofOfResidence: documents.directorOrAuthSignProofOfResidence,
            uboProofOfIdentity: documents.uboProofOfIdentity,
            uboProofOfResidence: documents.uboProofOfResidence,
            uboSourceOfWealth: documents.uboSourceOfWealth,
          };
        }),
        distinctUntilChanged(isEqualJSON),
        pairwise(),
        tap(
          ([
            previous,
            current,
          ]: [
            TIndividualDocuments,
            TIndividualDocuments,
          ]) => {
            Object.keys(current).forEach((field: keyof TIndividualDocuments) => {
              if (current[field] !== previous?.[field]) {
                this.updateDocumentFlag(current, field, `is${titlecase(field)}Removed`);
              }
            });
          },
        ),
      )
      .subscribe();
  }

  private updateDocumentFlag(
    controls: TIndividualDocuments,
    field: keyof TIndividualDocuments,
    flag: keyof TIndividualDocumentsFlags,
  ): void {
    const documentsFormGroup: FormGroup = this.parentFormGroup.controls.documents as FormGroup;

    const isFieldRemoved: boolean =
      this.documents()[field]?.length && !Boolean(controls[field]?.length);

    documentsFormGroup.patchValue({
      [flag]: isFieldRemoved,
    });
  }
}
