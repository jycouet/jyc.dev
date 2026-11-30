import { RestDataProvider, withRemult } from 'remult'

import type { LatestGlobalStats } from '$modules/at/AtController'
import { GlobalKey, KeyValue } from '$modules/global/Entities'

import type { PageLoad } from './$types'

export const load = (async (event) => {
  const kv = await withRemult(
    (remult) => remult.repo(KeyValue).findFirst({ key: GlobalKey.LATEST_GLOBAL_STATS }),
    { dataProvider: new RestDataProvider(() => ({ httpClient: event.fetch })) },
  )
  if (!kv) {
    return null
  }
  return kv.value as LatestGlobalStats
}) satisfies PageLoad
