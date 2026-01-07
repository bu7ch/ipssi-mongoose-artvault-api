// Plugin Mongoose pour implémenter le soft delete (mise en réserve)
export function softDeletePlugin(schema) {
    // Ajoute le champ miseEnReserveLe
    schema.add({ 
      miseEnReserveLe: { 
        type: Date, 
        default: null, 
        index: true 
      } 
    });
  
    // Crée un index partiel pour les documents en exposition
    schema.index({ miseEnReserveLe: 1 }, { 
      partialFilterExpression: { miseEnReserveLe: null } 
    });
  
    // Méthodes d'instance
    schema.methods.mettreEnReserve = function() {
      this.miseEnReserveLe = new Date();
      return this.save();
    };
  
    // Statics pour filtrer les documents en exposition
    schema.statics.findExposed = function(conditions = {}) {
      return this.find({ ...conditions, miseEnReserveLe: null });
    };
  
    // Méthode statique pour soft delete
    schema.statics.softDeleteOne = function(conditions) {
      return this.updateOne(conditions, { miseEnReserveLe: new Date() });
    };
  }
  