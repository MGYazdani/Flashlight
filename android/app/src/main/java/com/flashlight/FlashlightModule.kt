package com.flashlight

import android.content.Context
import android.hardware.camera2.CameraAccessException
import android.hardware.camera2.CameraCharacteristics
import android.hardware.camera2.CameraManager
import com.facebook.react.bridge.*

class FlashlightModule(reactContext: ReactApplicationContext) : ReactContextBaseJavaModule(reactContext) {

    private val cameraManager: CameraManager = reactContext.getSystemService(Context.CAMERA_SERVICE) as CameraManager
    private var cameraId: String? = null

    init {
        try {
            for (id in cameraManager.cameraIdList) {
                val hasFlash = cameraManager.getCameraCharacteristics(id)
                    .get(CameraCharacteristics.FLASH_INFO_AVAILABLE) ?: false
                if (hasFlash) {
                    cameraId = id
                    break
                }
            }
        } catch (e: CameraAccessException) {
            e.printStackTrace()
        }
    }

    override fun getName(): String = "FlashlightModule"

    @ReactMethod
    fun toggleFlash(state: Boolean, promise: Promise) {
        try {
            cameraId?.let {
                cameraManager.setTorchMode(it, state)
                promise.resolve("Torch toggled")
            } ?: promise.reject("NO_FLASH", "Device has no flashlight")
        } catch (e: CameraAccessException) {
            promise.reject("ERROR", e.message)
        }
    }
}
