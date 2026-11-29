import "server-only"

/**
 * Mode local « microservices first » : le gateway est le chemin d'exécution principal.
 * Pas de repli monolithique silencieux si PRIMARY=1.
 */
export function isMicroservicesPrimary(): boolean {
  return (
    process.env.MICROSERVICES_PRIMARY === "1" ||
    process.env.MICROSERVICES_PRIMARY === "true"
  )
}

export function isApiGatewayEnabled(): boolean {
  return (
    isMicroservicesPrimary() ||
    process.env.USE_API_GATEWAY === "1" ||
    process.env.USE_API_GATEWAY === "true"
  )
}

export function allowMonolithFallback(): boolean {
  return !isMicroservicesPrimary()
}