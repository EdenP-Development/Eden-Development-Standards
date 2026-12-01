package org.edenstarter.demo

import android.os.Bundle
import android.os.Handler
import android.os.Looper
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.unit.dp
import org.edenstarter.core.*
import java.io.File
import java.util.concurrent.Executors

// One process-wide owner and serial I/O queue for the demonstration record.
// Activity recreation does not cancel an already accepted write.
private object ProgressOwner {
    val worker = Executors.newSingleThreadExecutor()
    private var store: LocalStore<Counter>? = null
    fun get(directory: File): LocalStore<Counter> {
        return store ?: LocalStore(AtomicRecordBackend(File(directory, "progress.record")),
            1, CounterCodec, { Counter() }, { it.value >= 0 }).also { store = it }
    }
}

class MainActivity : ComponentActivity() {
    private var count by mutableIntStateOf(0)
    private var busy by mutableStateOf(true)
    private var writable by mutableStateOf(false)
    private var message by mutableIntStateOf(R.string.loading)
    private val main = Handler(Looper.getMainLooper())
    private fun load() {
        val directory = filesDir
        ProgressOwner.worker.execute {
            val result = ProgressOwner.get(directory).read()
            main.post {
                if (!isDestroyed) {
                    count = result.value.value
                    writable = result.status in setOf(ReadStatus.EMPTY, ReadStatus.OK)
                    busy = false
                    message = if (writable) R.string.ready else R.string.blocked
                }
            }
        }
    }
    private fun increment() {
        if (busy || !writable) return
        busy = true
        message = R.string.saving
        val directory = filesDir
        ProgressOwner.worker.execute {
            val store = ProgressOwner.get(directory)
            val before = store.read()
            val result = if (before.status in setOf(ReadStatus.EMPTY, ReadStatus.OK))
                store.write(before.value.increment()) else WriteStatus.BLOCKED
            val after = store.read()
            main.post {
                if (!isDestroyed) {
                    count = after.value.value
                    writable = result == WriteStatus.OK && after.status == ReadStatus.OK
                    busy = false
                    message = if (writable) R.string.saved else R.string.blocked
                }
            }
        }
    }
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        load()
        setContent {
            MaterialTheme {
                Scaffold { padding ->
                    Column(Modifier.fillMaxSize().padding(padding).verticalScroll(rememberScrollState()).padding(24.dp),
                        verticalArrangement = Arrangement.spacedBy(16.dp)) {
                        Text(stringResource(R.string.title), style = MaterialTheme.typography.headlineSmall)
                        if (!busy || writable) Text(stringResource(R.string.count, count))
                        Button(onClick = ::increment, enabled = !busy && writable) {
                            Text(stringResource(R.string.increment))
                        }
                        Text(stringResource(message))
                    }
                }
            }
        }
    }
}
