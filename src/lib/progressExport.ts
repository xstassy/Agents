export function createProgressExport(storage:Pick<Storage,'getItem'>,progress:unknown,exportedAt=new Date().toISOString()){
 return {schemaVersion:1,brand:'abilka',exportedAt,progress,trainingSettings:storage.getItem('abilka-training-settings-v1'),activeTraining:storage.getItem('abilka-active-session-v1'),trainingHistory:storage.getItem('abilka-session-history-v1'),diagnosticSettings:storage.getItem('abilka-diagnostic-settings-v1'),activeDiagnostic:storage.getItem('abilka-active-diagnostic-v1'),diagnostics:storage.getItem('abilka-diagnostics-v1')};
}
